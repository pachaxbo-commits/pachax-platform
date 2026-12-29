const { belowQuickMinimum } = require('./quickPricing.cjs');
const { randomUUID } = require('node:crypto');
const { HttpsError } = require('firebase-functions/v2/https');
const { FieldPath, FieldValue, Timestamp } = require('firebase-admin/firestore');
const { getApps } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');

function resolveAdminAuth() {
  const apps = getApps();
  const defaultApp = apps.find(a => a.name === '[DEFAULT]');
  if (defaultApp) return getAuth(defaultApp);
  if (apps.length > 0) return getAuth(apps[0]);
  return getAuth();
}
const { BusinessTemplateRegistry } = require('./generated/templates.js');
const { PUBLIC_TEMPLATES, OFFICIAL_COMMERCIAL_TEMPLATES, PLAN_ELIGIBLE_TEMPLATE_IDS } = require('./generated/publicTemplates.js');
const { id } = require('./authorization.cjs');
const { retailCustomization } = require('./retailCustomization.cjs');
const { settingsPatch } = require('./tenants.cjs');
const { platformActor, cleanText, auditPlatform } = require('./platformAuthorization.cjs');
const commercialOnboarding = require('./commercialOnboarding.cjs');
const assistedTenantProvisioning = require('./assistedTenantProvisioning.cjs');
const commercialBilling = require('./commercialBilling.cjs');
const { normalizeCapabilitiesV1, normalizeCapabilityAdjustments } = require('./commercialCapabilities.cjs');

const DIRECTORY_LIMIT = 50;
// La identidad canónica técnica viene del registro público; no duplicar una lista
// parcial que confunda hamburger_shop con restaurant_pos.
const COMMERCIAL_TEMPLATE_IDS = Object.freeze([...new Set([...OFFICIAL_COMMERCIAL_TEMPLATES, ...PUBLIC_TEMPLATES.map(template => template.id)])]);
const COMMERCIAL_PLAN_TEMPLATE_IDS = Object.freeze([...new Set([...PLAN_ELIGIBLE_TEMPLATE_IDS, ...PUBLIC_TEMPLATES.map(template => template.id)])]);
const READ_SESSION_MS = 60 * 60 * 1000;
const EDIT_SESSION_MS = 15 * 60 * 1000;

async function commitCommercialBatch(db, batch, refreshPublicSnapshot) {
  if (refreshPublicSnapshot) return commercialOnboarding.commitPublicCatalogMutation(db, batch);
  return batch.commit();
}

function expectedRevision(request) {
  const revision = request.data?.expectedRevision;
  if (!Number.isSafeInteger(revision) || revision < 0) {
    throw new HttpsError('invalid-argument', 'Falta la revisión del registro. Recarga la configuración antes de guardar.');
  }
  return revision;
}

async function commitVersionedCommercialRecord(db, {
  ref, expected, payload, actor, action, reason, metadata = null,
  refreshPublicSnapshot = false, remove = false,
}) {
  const catalogMetaRef = db.doc('platformConfig/publicCommercialCatalogMeta');
  let revision;
  await db.runTransaction(async tx => {
    const [snapshot, catalogMeta] = await Promise.all([
      tx.get(ref),
      refreshPublicSnapshot ? tx.get(catalogMetaRef) : Promise.resolve(null),
    ]);
    const currentRevision = snapshot.exists ? Number(snapshot.data()?.revision ?? 0) : 0;
    if (!Number.isSafeInteger(currentRevision) || currentRevision < 0) {
      throw new HttpsError('failed-precondition', 'La revisión guardada no es válida; solicita soporte antes de modificar este registro.');
    }
    if (currentRevision !== expected) {
      throw new HttpsError('aborted', 'Este registro cambió desde que lo abriste. Recarga la sección y vuelve a aplicar tus cambios.');
    }
    revision = currentRevision + 1;
    const now = FieldValue.serverTimestamp();
    if (remove) tx.delete(ref);
    else tx.set(ref, { ...payload, revision, updatedAt: now });
    auditPlatform(db, tx, actor, action, {
      resource: ref.path,
      reason,
      metadata: metadata ? { ...metadata, revision } : { revision },
    });
    if (refreshPublicSnapshot) {
      const currentCatalogRevision = catalogMeta?.exists ? Number(catalogMeta.data()?.revision) : 0;
      if (!Number.isSafeInteger(currentCatalogRevision) || currentCatalogRevision < 0) {
        throw new HttpsError('failed-precondition', 'El catálogo público tiene una revisión inválida; no se aplicó el cambio.');
      }
      tx.set(catalogMetaRef, { revision: currentCatalogRevision + 1, updatedAt: now }, { merge: true });
    }
  }, { maxAttempts: 10 });
  if (refreshPublicSnapshot) await commercialOnboarding.refreshPublicCommercialCatalogSnapshot(db);
  return revision;
}

function limit(value, fallback = 25) {
  const parsed = Number(value ?? fallback);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > DIRECTORY_LIMIT) throw new HttpsError('invalid-argument', 'Límite inválido.');
  return parsed;
}

function encodeCursor(value) {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}

function decodeCursor(value) {
  if (!value) return null;
  try {
    const parsed = JSON.parse(Buffer.from(String(value), 'base64url').toString('utf8'));
    if (typeof parsed.nameKey !== 'string' || typeof parsed.tenantId !== 'string') throw new Error();
    return { nameKey: parsed.nameKey, tenantId: id(parsed.tenantId) };
  } catch { throw new HttpsError('invalid-argument', 'Cursor inválido.'); }
}

function tenantSummary(data) {
  return {
    tenantId: data.tenantId,
    name: data.name,
    businessType: data.businessType,
    status: data.status,
    subscriptionStatus: data.subscriptionStatus,
    planKey: data.planKey ?? null,
    userCount: data.userCount ?? null,
    branchCount: data.branchCount ?? null,
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
  };
}

async function validateOperator(db, request) {
  const actor = await platformActor(db, request);
  return { uid: actor.uid, role: actor.operator.role, permissions: actor.permissions };
}

async function listTenants(db, request) {
  await platformActor(db, request, 'tenants.read');
  const pageSize = limit(request.data?.limit);
  const cursor = decodeCursor(request.data?.cursor);
  let query = db.collection('tenants').orderBy('nameKey').orderBy(FieldPath.documentId()).limit(pageSize + 1);
  if (cursor) query = query.startAfter(cursor.nameKey, cursor.tenantId);
  const snapshot = await query.get();
  const docs = snapshot.docs.slice(0, pageSize);
  const last = docs.at(-1);
  return {
    tenants: docs.map(doc => tenantSummary(doc.data())),
    nextCursor: snapshot.size > pageSize && last ? encodeCursor({ nameKey: last.data().nameKey || '', tenantId: last.id }) : null,
  };
}

async function tenantDetail(db, request) {
  const actor = await platformActor(db, request, 'tenants.read');
  const tenantId = id(request.data?.tenantId);
  const root = db.doc(`tenants/${tenantId}`);
  const [tenant, members, rolesSnap] = await Promise.all([
    root.get(),
    root.collection('members').orderBy('createdAt').limit(100).get(),
    root.collection('roles').get(),
  ]);
  if (!tenant.exists) throw new HttpsError('not-found', 'Empresa no encontrada.');
  const batch = db.batch();
  auditPlatform(db, batch, actor, 'tenant.detail.read', { tenantId, resource: `tenants/${tenantId}` });
  await batch.commit();
  return {
    tenant: { ...tenantSummary(tenant.data()), branding: tenant.data().branding, configuration: tenant.data().configuration, templateVersion: tenant.data().templateVersion },
    members: members.docs.map(doc => {
      const row = doc.data();
      return { uid: doc.id, displayName: row.displayName || '', email: row.email || '', roleId: row.roleId, status: row.status, branchIds: row.branchIds || [], routeIds: row.routeIds || [] };
    }),
    roles: rolesSnap.docs.map(doc => ({ id: doc.id, name: doc.data().name || doc.id, permissions: doc.data().permissions || [] })),
  };
}

async function listTemplates(db, request) {
  await platformActor(db, request, 'templates.preview');
  return Object.values(BusinessTemplateRegistry).map(template => ({
    businessType: template.businessType,
    name: template.name,
    description: template.description,
    version: template.version,
    capabilities: template.capabilities,
    modules: template.modules,
    roles: template.roles.map(role => ({ id: role.id, name: role.name })),
    units: template.units,
  }));
}

async function beginSupport(db, request) {
  const actor = await platformActor(db, request, 'support.read');
  const tenantId = id(request.data?.tenantId);
  const viewedRoleId = id(request.data?.viewedRoleId);
  const [tenant, role] = await Promise.all([db.doc(`tenants/${tenantId}`).get(), db.doc(`tenants/${tenantId}/roles/${viewedRoleId}`).get()]);
  if (!tenant.exists || !role.exists) throw new HttpsError('not-found', 'Empresa o rol no encontrado.');
  const sessionId = randomUUID();
  const now = Date.now();
  const session = {
    id: sessionId,
    operatorUid: actor.uid,
    tenantId,
    viewedRoleId,
    mode: 'read-only',
    reason: null,
    startedAt: FieldValue.serverTimestamp(),
    expiresAt: Timestamp.fromMillis(now + READ_SESSION_MS),
    updatedAt: FieldValue.serverTimestamp(),
  };
  const batch = db.batch();
  batch.set(db.doc(`supportSessions/${actor.uid}`), session);
  auditPlatform(db, batch, actor, 'support.started', { tenantId, resource: `supportSessions/${actor.uid}`, metadata: { sessionId, viewedRoleId, mode: 'read-only' } });
  await batch.commit();
  return { id: sessionId, tenantId, viewedRoleId, mode: 'read-only', expiresAt: new Date(now + READ_SESSION_MS).toISOString() };
}

async function supportContext(db, request) {
  const actor = await platformActor(db, request, 'support.read');
  const session = await db.doc(`supportSessions/${actor.uid}`).get();
  const data = session.data();
  if (!session.exists || data?.id !== request.data?.sessionId || data.expiresAt?.toMillis() <= Date.now()) throw new HttpsError('failed-precondition', 'La sesión de soporte no está activa.');
  const [tenant, role] = await Promise.all([db.doc(`tenants/${data.tenantId}`).get(), db.doc(`tenants/${data.tenantId}/roles/${data.viewedRoleId}`).get()]);
  if (!tenant.exists || !role.exists) throw new HttpsError('not-found', 'El contexto de soporte ya no existe.');
  return {
    operatorUid: actor.uid,
    tenant: tenantSummary(tenant.data()),
    viewedRole: { id: role.id, name: role.data().name || role.id, permissions: role.data().permissions || [] },
    mode: data.mode,
    expiresAt: data.expiresAt.toDate().toISOString(),
  };
}

async function elevateSupport(db, request) {
  const actor = await platformActor(db, request, 'support.elevate');
  if (request.data?.confirmed !== true) throw new HttpsError('failed-precondition', 'Confirma expresamente la elevación.');
  const reason = cleanText(request.data?.reason, 'Motivo', 8, 500);
  const ref = db.doc(`supportSessions/${actor.uid}`);
  let result;
  await db.runTransaction(async tx => {
    const current = await tx.get(ref);
    const session = current.data();
    if (!current.exists || session?.id !== request.data?.sessionId || session.expiresAt?.toMillis() <= Date.now()) throw new HttpsError('failed-precondition', 'La sesión de soporte no está activa.');
    const expiresAt = Timestamp.fromMillis(Date.now() + EDIT_SESSION_MS);
    tx.update(ref, { mode: 'editing', reason, expiresAt, elevatedAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
    auditPlatform(db, tx, actor, 'support.elevated', { tenantId: session.tenantId, reason, resource: `supportSessions/${actor.uid}`, metadata: { sessionId: session.id } });
    result = { id: session.id, tenantId: session.tenantId, mode: 'editing', expiresAt: expiresAt.toDate().toISOString() };
  });
  return result;
}

async function supportUpdateSettings(db, request) {
  const actor = await platformActor(db, request, 'support.elevate');
  const sessionRef = db.doc(`supportSessions/${actor.uid}`);
  await db.runTransaction(async tx => {
    const sessionSnap = await tx.get(sessionRef);
    const session = sessionSnap.data();
    if (!sessionSnap.exists || session?.id !== request.data?.sessionId || session.mode !== 'editing' || !session.reason || session.expiresAt?.toMillis() <= Date.now()) {
      throw new HttpsError('permission-denied', 'La sesión elevada no está vigente.');
    }
    const tenantRef = db.doc(`tenants/${session.tenantId}`);
    const tenantSnap = await tx.get(tenantRef);
    if (!tenantSnap.exists) throw new HttpsError('not-found', 'Empresa no encontrada.');
    if (request.data.retailCustomization !== undefined) {
      const value = retailCustomization(session, tenantSnap.data(), request.data.tenantId, request.data.retailCustomization);
      if (!value) throw new HttpsError('invalid-argument', 'Verifica la empresa, la sesión y los textos de comercio.');
      tx.update(tenantRef, { 'configuration.retailCustomization': value, updatedAt: FieldValue.serverTimestamp() });
      auditPlatform(db, tx, actor, 'support.retailCustomization.updated', { tenantId: session.tenantId, reason: session.reason,
        resource: tenantRef.path, metadata: { sessionId: session.id, fields: Object.keys(value) } });
      return;
    }
    const patch = settingsPatch(tenantSnap.data(), request.data?.changes || {});
    patch.updatedAt = FieldValue.serverTimestamp();
    tx.update(tenantRef, patch);
    auditPlatform(db, tx, actor, 'support.tenantSettings.updated', { tenantId: session.tenantId, reason: session.reason, resource: `tenants/${session.tenantId}` });
  });
  return { changed: true };
}

async function endSupport(db, request) {
  const actor = await platformActor(db, request, 'support.read');
  const ref = db.doc(`supportSessions/${actor.uid}`);
  await db.runTransaction(async tx => {
    const current = await tx.get(ref);
    if (!current.exists || current.data()?.id !== request.data?.sessionId) throw new HttpsError('not-found', 'Sesión no encontrada.');
    auditPlatform(db, tx, actor, 'support.ended', { tenantId: current.data().tenantId, resource: `supportSessions/${actor.uid}`, metadata: { sessionId: current.data().id } });
    tx.delete(ref);
  });
  return { ended: true };
}

async function queryAudit(db, request) {
  await platformActor(db, request, 'audit.read');
  const pageSize = limit(request.data?.limit);
  const snapshot = await db.collection('platformAuditLogs').orderBy('createdAt', 'desc').limit(pageSize).get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), createdAt: doc.data().createdAt?.toDate?.().toISOString() || null }));
}

async function listOperators(db, request) {
  await platformActor(db, request, 'operators.manage');
  const snapshot = await db.collection('platformOperators').orderBy('createdAt', 'desc').limit(50).get();
  return {
    operators: snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        uid: doc.id,
        email: data.email || null,
        role: data.role,
        active: Boolean(data.active),
        createdAt: data.createdAt?.toDate?.().toISOString() || null,
        updatedAt: data.updatedAt?.toDate?.().toISOString() || null,
      };
    }),
  };
}

async function manageOperator(db, request) {
  const actor = await platformActor(db, request, 'operators.manage');
  const targetUidInput = request.data?.targetUid ? String(request.data.targetUid).trim() : '';
  const role = cleanText(request.data?.role, 'Rol', 1, 50);
  const active = Boolean(request.data?.active);
  const emailInput = typeof request.data?.email === 'string' ? request.data.email.trim().toLowerCase() : null;

  const validRoles = ['platform_owner', 'platform_admin', 'platform_support', 'platform_content', 'platform_finance'];
  if (!validRoles.includes(role)) {
    throw new HttpsError('invalid-argument', `Rol no válido: ${role}`);
  }

  const auth = resolveAdminAuth();
  let authUser;
  if (targetUidInput) {
    try {
      authUser = await auth.getUser(targetUidInput);
    } catch {
      if (emailInput) {
        try {
          authUser = await auth.getUserByEmail(emailInput);
        } catch {
          throw new HttpsError('not-found', `No se encontró usuario Firebase con correo ${emailInput}.`);
        }
      } else {
        throw new HttpsError('not-found', `No se encontró usuario Firebase con UID ${targetUidInput}.`);
      }
    }
  } else if (emailInput) {
    try {
      authUser = await auth.getUserByEmail(emailInput);
    } catch {
      throw new HttpsError('not-found', `No se encontró usuario Firebase con correo ${emailInput}.`);
    }
  } else {
    throw new HttpsError('invalid-argument', 'UID o correo de operador requerido.');
  }

  const finalUid = authUser.uid;

  // Si se intenta desactivar o degradar a sí mismo, verificar que quede al menos otro owner activo
  if (finalUid === actor.uid && (role !== 'platform_owner' || !active)) {
    const ownersSnap = await db.collection('platformOperators')
      .where('role', '==', 'platform_owner')
      .where('active', '==', true)
      .get();
    if (ownersSnap.size <= 1) {
      throw new HttpsError('failed-precondition', 'Debe existir al menos un platform_owner activo en la plataforma.');
    }
  }

  const previousClaims = authUser.customClaims || {};

  // Actualizar claims en Firebase Auth
  await auth.setCustomUserClaims(finalUid, {
    ...previousClaims,
    platform: active,
    platformRole: active ? role : null,
  });

  // Actualizar metadata en Firestore
  const opRef = db.doc(`platformOperators/${finalUid}`);
  const opSnap = await opRef.get();
  const now = FieldValue.serverTimestamp();

  await opRef.set({
    uid: finalUid,
    email: authUser.email || emailInput || '',
    role,
    active,
    updatedAt: now,
    updatedBy: actor.uid,
    createdAt: opSnap.exists ? (opSnap.data().createdAt || now) : now,
  }, { merge: true });

  const batch = db.batch();
  auditPlatform(db, batch, actor, 'operator.managed', {
    resource: `platformOperators/${finalUid}`,
    reason: `Configuración de operador platform: rol=${role}, activo=${active}`,
    metadata: { targetUid: finalUid, role, active, email: authUser.email || emailInput },
  });
  await batch.commit();

  return { success: true, uid: finalUid, email: authUser.email || emailInput, role, active };
}

async function getPlatformStats(db, request) {
  await platformActor(db, request, 'tenants.read');
  const tenantsSnap = await db.collection('tenants').get();
  const totalTenants = tenantsSnap.size;
  const tenantsByType = {
    restaurant_pos: 0,
    route_distribution: 0,
    nightclub_lounge: 0,
    gelateria_weight_cafe: 0,
    other: 0,
  };
  let activeTenants = 0;
  let trialTenants = 0;

  tenantsSnap.docs.forEach(doc => {
    const data = doc.data();
    const bType = data.businessType;
    if (bType && Object.prototype.hasOwnProperty.call(tenantsByType, bType)) {
      tenantsByType[bType] = (tenantsByType[bType] || 0) + 1;
    } else {
      tenantsByType.other = (tenantsByType.other || 0) + 1;
    }
    if (data.status === 'active') activeTenants++;
    if (data.status === 'trial') trialTenants++;
  });

  return {
    totalTenants,
    activeTenants,
    trialTenants,
    tenantsByType,
    billingIntegrated: false,
    billingNotice: 'Sin integración de facturación',
  };
}

const OFFICIAL_CANONICAL_TEMPLATE_IDS = Object.freeze([...COMMERCIAL_TEMPLATE_IDS, null]);

async function publishPlan(db, request) {
  const actor = await platformActor(db, request, 'plans.manage');
  const expected = expectedRevision(request);
  const planId = cleanText(request.data?.planId, 'ID de plan', 1, 100);
  const status = cleanText(request.data?.status, 'Estado', 1, 20);

  if (!['published', 'draft'].includes(status)) {
    throw new HttpsError('invalid-argument', 'El estado del plan debe ser published o draft.');
  }

  const planRef = db.doc(`platformPlans/${planId}`);
  const planSnap = await planRef.get();
  if (!planSnap.exists) {
    throw new HttpsError('not-found', 'Plan no encontrado.');
  }

  const planData = planSnap.data();
  const templateId = planData.templateId;
  if (!templateId || !COMMERCIAL_PLAN_TEMPLATE_IDS.includes(templateId)) {
    throw new HttpsError('invalid-argument', `Plantilla no elegible para planes de suscripción: ${templateId}`);
  }

  const planKind = planData.planKind === 'free' ? 'free' : 'paid';

  if (status === 'published') {
    if (belowQuickMinimum(planData)) throw new HttpsError('failed-precondition', 'Los planes rápidos parten de Bs 220 mensuales.');
    if (planData.priceApproval !== 'approved') throw new HttpsError('failed-precondition', 'La tarifa requiere aprobación explícita antes de publicarse.');
    if (planKind === 'free') throw new HttpsError('failed-precondition', 'Plan Free permanece sin publicación hasta completar su flujo seguro, anuncios y controles antiabuso.');
    const template = PUBLIC_TEMPLATES.find(item => item.id === templateId);
    normalizeCapabilitiesV1(planData.capabilitiesV1, template?.businessType);
    if (Array.isArray(planData.technicalEntitlements) && planData.technicalEntitlements.length > 0) {
      throw new HttpsError('failed-precondition', 'Los entitlements técnicos todavía no están conectados a Billing Core y no se pueden publicar como capacidades activas.');
    }
    if (!Array.isArray(planData.includedFeatures) || planData.includedFeatures.length === 0
      || planData.includedFeatures.some(feature => typeof feature !== 'string' || !feature.trim() || feature.length > 180)) {
      throw new HttpsError('failed-precondition', 'El plan requiere características comerciales válidas.');
    }
    if (planKind !== 'free' && (!(Number(planData.monthlyPriceUSD) > 0)
      || !(Number(planData.annualPriceUSD) > 0)
      || planData.annualPriceUnit !== 'annual_total_12_months')) {
      throw new HttpsError('failed-precondition', 'Un plan publicado requiere precio mensual y confirmación de que el importe anual es el total de 12 meses.');
    }
    if (planKind === 'free') {
      if (Number(planData.monthlyPriceUSD || 0) !== 0 || Number(planData.annualPriceUSD || 0) !== 0) {
        throw new HttpsError('failed-precondition', 'Un plan gratuito debe tener precio mensual y anual exactamente 0.');
      }
      if (planData.adsRequired !== true) {
        throw new HttpsError('failed-precondition', 'Un plan gratuito requiere adsRequired=true.');
      }
      const freePublishedSnap = await db.collection('platformPlans')
        .where('templateId', '==', templateId)
        .where('status', '==', 'published')
        .get();
      const otherFreePublished = freePublishedSnap.docs.filter(d => d.id !== planId && d.data().planKind === 'free');
      if (otherFreePublished.length >= 1) {
        throw new HttpsError('failed-precondition', 'Cada plantilla permite como máximo 1 Plan Gratuito publicado simultáneamente.');
      }
    } else {
      const paidPublishedSnap = await db.collection('platformPlans')
        .where('templateId', '==', templateId)
        .where('status', '==', 'published')
        .get();
      const otherPaidPublished = paidPublishedSnap.docs.filter(d => d.id !== planId && d.data().planKind !== 'free');
      if (otherPaidPublished.length >= 3) {
        throw new HttpsError('failed-precondition', 'Cada plantilla permite un máximo de 3 planes de pago activos publicados simultáneamente en el catálogo.');
      }
    }
  }

  const now = FieldValue.serverTimestamp();
  const updateData = {
    ...planData,
    status,
    updatedBy: actor.uid,
  };
  if (status === 'published') {
    updateData.publishedAt = now;
    updateData.publishedBy = actor.uid;
  }
  const revision = await commitVersionedCommercialRecord(db, {
    ref: planRef,
    expected,
    payload: updateData,
    actor,
    action: status === 'published' ? 'plan.publish' : 'plan.unpublish',
    reason: status === 'published' ? 'Publicación explícita de plan' : 'Despublicación de plan a borrador',
    metadata: {
      planId, status, templateId, planKind,
      monthlyPriceUSD: Number(planData.monthlyPriceUSD || 0),
      annualPriceUSD: Number(planData.annualPriceUSD || 0),
      currency: planData.currency || 'USD',
      includedFeatureCount: Array.isArray(planData.includedFeatures) ? planData.includedFeatures.length : 0,
    },
    refreshPublicSnapshot: status === 'published' || planData.status === 'published',
  });
  return { success: true, planId, status, revision };
}

async function savePlan(db, request) {
  const actor = await platformActor(db, request, 'plans.manage');
  const expected = expectedRevision(request);
  const plan = request.data?.plan;
  if (!plan || typeof plan !== 'object' || !plan.id) {
    throw new HttpsError('invalid-argument', 'Datos de plan inválidos.');
  }
  const allowedPlanFields = new Set([
    'id', 'templateId', 'name', 'planKind', 'priceApproval', 'tierLevel', 'monthlyPriceUSD', 'annualPriceUSD', 'annualPriceUnit',
    'currency', 'billingPeriod', 'badge', 'isPopular', 'adsRequired', 'clientProfile', 'limitsLabel',
    'includedFeatures', 'technicalEntitlements', 'ctaLabel', 'status', 'order', 'commercialVersion',
    'capabilitiesV1', 'createdAt', 'updatedAt', 'updatedBy', 'publishedAt', 'publishedBy', 'revision',
  ]);
  if (Object.keys(plan).some(key => !allowedPlanFields.has(key))) {
    throw new HttpsError('invalid-argument', 'El plan incluye campos fuera del contrato comercial; los entitlements y la suscripción se administran aparte.');
  }
  const planId = cleanText(plan.id, 'ID de plan', 1, 100);
  const name = cleanText(plan.name, 'Nombre de plan', 1, 100);
  const status = cleanText(plan.status || 'draft', 'Estado', 1, 20);
  if (!['published', 'draft'].includes(status)) {
    throw new HttpsError('invalid-argument', 'El estado del plan debe ser published o draft.');
  }

  const templateId = cleanText(plan.templateId, 'ID de plantilla', 1, 50);
  if (!COMMERCIAL_PLAN_TEMPLATE_IDS.includes(templateId)) {
    throw new HttpsError('invalid-argument', `Plantilla no elegible para planes de suscripción: ${templateId}`);
  }

  const planKind = plan.planKind === 'free' ? 'free' : 'paid';
  if (plan.planKind !== undefined && !['free', 'paid'].includes(plan.planKind)) {
    throw new HttpsError('invalid-argument', 'La modalidad de plan debe ser free o paid.');
  }
  let monthlyPrice = Number(plan.monthlyPriceUSD ?? 0);
  let annualPrice = Number(plan.annualPriceUSD ?? 0);
  if (plan.annualPriceUnit !== undefined && plan.annualPriceUnit !== null
    && plan.annualPriceUnit !== 'annual_total_12_months') {
    throw new HttpsError('invalid-argument', 'La unidad del precio anual no es válida.');
  }
  const annualPriceUnit = plan.annualPriceUnit === 'annual_total_12_months' ? plan.annualPriceUnit : null;

  if (!Number.isFinite(monthlyPrice) || monthlyPrice < 0 || !Number.isFinite(annualPrice) || annualPrice < 0) {
    throw new HttpsError('invalid-argument', 'Los precios deben ser valores numéricos válidos mayores o iguales a 0.');
  }

  let adsRequired = Boolean(plan.adsRequired);
  const currency = plan.currency || 'USD';
  if (!['USD', 'BOB'].includes(currency)) {
    throw new HttpsError('invalid-argument', 'La moneda del plan no es válida.');
  }
  if (status === 'published' && belowQuickMinimum(plan)) throw new HttpsError('failed-precondition', 'Los planes rápidos parten de Bs 220 mensuales.');
  const priceApproval = plan.priceApproval === 'approved' ? 'approved' : 'pending';
  if (priceApproval === 'approved' && actor.operator.role !== 'platform_owner') {
    throw new HttpsError('permission-denied', 'Solo Platform Owner puede aprobar una tarifa comercial oficial.');
  }
  if (plan.technicalEntitlements !== undefined
    && (!Array.isArray(plan.technicalEntitlements)
      || plan.technicalEntitlements.some(value => typeof value !== 'string' || !value.trim()))) {
    throw new HttpsError('invalid-argument', 'Los entitlements técnicos del plan deben ser una lista válida.');
  }
  let tierLevel = plan.tierLevel;
  const canonicalTemplate = PUBLIC_TEMPLATES.find(item => item.id === templateId);
  let capabilitiesV1 = null;
  if (plan.capabilitiesV1 !== undefined) {
    if (!canonicalTemplate) throw new HttpsError('failed-precondition', 'La plantilla no tiene identidad técnica para capacidades V1.');
    capabilitiesV1 = normalizeCapabilitiesV1(plan.capabilitiesV1, canonicalTemplate.businessType);
    if (capabilitiesV1.features.adsRequired !== (planKind === 'free' ? true : adsRequired)) {
      throw new HttpsError('invalid-argument', 'La publicidad del plan y el contrato de capacidades deben coincidir.');
    }
  }

  if (planKind === 'free') {
    if (monthlyPrice !== 0 || annualPrice !== 0) {
      throw new HttpsError('failed-precondition', 'Un plan gratuito debe tener precio mensual y anual exactamente 0.');
    }
    adsRequired = true;
    tierLevel = undefined;
  } else {
    if (tierLevel !== undefined && ![1, 2, 3].includes(Number(tierLevel))) {
      throw new HttpsError('invalid-argument', 'El tierLevel para un plan de pago debe ser 1, 2 o 3.');
    }
  }

  if (status === 'published') {
    if (planKind === 'free') throw new HttpsError('failed-precondition', 'El Plan Free permanece sin publicación hasta completar su flujo seguro, anuncios y controles antiabuso.');
    if (!capabilitiesV1) throw new HttpsError('failed-precondition', 'Completa el contrato de capacidades V1 antes de publicar el plan.');
    if (!Array.isArray(plan.includedFeatures) || plan.includedFeatures.length === 0
      || plan.includedFeatures.some(feature => typeof feature !== 'string' || !feature.trim() || feature.length > 180)) {
      throw new HttpsError('failed-precondition', 'Completa características comerciales válidas antes de publicar el plan.');
    }
    if (priceApproval !== 'approved') {
      throw new HttpsError('failed-precondition', 'El precio del plan requiere aprobación comercial explícita antes de publicarse.');
    }
    if (Array.isArray(plan.technicalEntitlements) && plan.technicalEntitlements.length > 0) {
      throw new HttpsError('failed-precondition', 'Los entitlements técnicos todavía no están conectados a Billing Core y no se pueden publicar como capacidades activas.');
    }
    if (planKind !== 'free' && (!(monthlyPrice > 0) || !(annualPrice > 0)
      || annualPriceUnit !== 'annual_total_12_months')) {
      throw new HttpsError('failed-precondition', 'Un plan publicado requiere precio mensual y confirmación de que el importe anual es el total de 12 meses.');
    }
    if (planKind === 'free') {
      const freePublishedSnap = await db.collection('platformPlans')
        .where('templateId', '==', templateId)
        .where('status', '==', 'published')
        .get();
      const otherFreePublished = freePublishedSnap.docs.filter(d => d.id !== planId && d.data().planKind === 'free');
      if (otherFreePublished.length >= 1) {
        throw new HttpsError('failed-precondition', 'Cada plantilla permite como máximo 1 Plan Gratuito publicado simultáneamente.');
      }
    } else {
      const paidPublishedSnap = await db.collection('platformPlans')
        .where('templateId', '==', templateId)
        .where('status', '==', 'published')
        .get();
      const otherPaidPublished = paidPublishedSnap.docs.filter(d => d.id !== planId && d.data().planKind !== 'free');
      if (otherPaidPublished.length >= 3) {
        throw new HttpsError('failed-precondition', 'Cada plantilla permite un máximo de 3 planes de pago activos publicados simultáneamente en el catálogo.');
      }
    }
  }

  const planRef = db.doc(`platformPlans/${planId}`);
  const planSnap = await planRef.get();
  if (annualPriceUnit === 'annual_total_12_months'
    && planSnap.data()?.annualPriceUnit !== annualPriceUnit
    && actor.operator.role !== 'platform_owner') {
    throw new HttpsError('permission-denied', 'Solo Platform Owner puede confirmar la unidad del precio anual.');
  }
  const now = FieldValue.serverTimestamp();

  const payload = {
    ...plan,
    id: planId,
    name,
    templateId,
    planKind,
    monthlyPriceUSD: monthlyPrice,
    annualPriceUSD: annualPrice,
    annualPriceUnit,
    currency,
    adsRequired,
    priceApproval,
    technicalEntitlements: Array.isArray(plan.technicalEntitlements) ? plan.technicalEntitlements : [],
    ...(capabilitiesV1 ? { capabilitiesV1 } : {}),
    commercialVersion: (Number(planSnap.data()?.commercialVersion) || 0) + 1,
    status,
    updatedAt: now,
    updatedBy: actor.uid,
    createdAt: planSnap.exists ? (planSnap.data().createdAt || now) : now,
  };
  if (tierLevel !== undefined) {
    payload.tierLevel = Number(tierLevel);
  } else {
    delete payload.tierLevel;
  }

  const revision = await commitVersionedCommercialRecord(db, {
    ref: planRef,
    expected,
    payload,
    actor,
    action: planSnap.exists ? 'plan.update' : 'plan.create',
    reason: 'Guardado de configuración de plan comercial',
    metadata: {
      planId, name: plan.name, status, templateId, planKind, priceApproval,
      monthlyPriceUSD: monthlyPrice,
      annualPriceUSD: annualPrice,
      annualPriceUnit,
      currency,
      includedFeatureCount: Array.isArray(plan.includedFeatures) ? plan.includedFeatures.length : 0,
    },
    refreshPublicSnapshot: status === 'published' || planSnap.data()?.status === 'published',
  });
  return { success: true, planId, revision };
}

async function deletePlan(db, request) {
  const actor = await platformActor(db, request, 'plans.manage');
  const expected = expectedRevision(request);
  const planId = cleanText(request.data?.planId, 'ID de plan', 1, 100);

  const planRef = db.doc(`platformPlans/${planId}`);
  const planSnap = await planRef.get();
  if (!planSnap.exists) {
    throw new HttpsError('not-found', 'Plan no encontrado.');
  }

  await commitVersionedCommercialRecord(db, {
    ref: planRef, expected, payload: {}, actor, action: 'plan.delete',
    reason: 'Eliminación de plan comercial', metadata: { planId }, remove: true,
    refreshPublicSnapshot: planSnap.data().status === 'published',
  });
  return { success: true, planId };
}

async function saveTemplate(db, request) {
  const actor = await platformActor(db, request, 'content.manage');
  const expected = expectedRevision(request);
  const template = request.data?.template;
  if (!template || typeof template !== 'object' || !template.id) {
    throw new HttpsError('invalid-argument', 'Datos de plantilla inválidos.');
  }
  const templateId = cleanText(template.id, 'ID de plantilla', 1, 100);
  if (!COMMERCIAL_TEMPLATE_IDS.includes(templateId)) {
    throw new HttpsError('invalid-argument', `Plantilla comercial no autorizada o no registrada: ${templateId}`);
  }
  if (template.templateId !== undefined && template.templateId !== templateId) {
    throw new HttpsError('invalid-argument', 'La identidad de plantilla es fija y debe coincidir con su ficha oficial.');
  }

  // Invariante de identidad técnica: no permitir que una plantilla se remapee arbitrariamente
  if (template.canonicalTemplateId !== undefined) {
    if (!OFFICIAL_CANONICAL_TEMPLATE_IDS.includes(template.canonicalTemplateId)) {
      throw new HttpsError('invalid-argument', `canonicalTemplateId no válido: ${template.canonicalTemplateId}`);
    }
    if (templateId === 'custom') {
      if (template.canonicalTemplateId !== null) {
        throw new HttpsError('invalid-argument', 'Plantilla custom no tiene canonicalTemplateId.');
      }
    } else if (template.canonicalTemplateId !== templateId
      && !(templateId === 'hamburger' && template.canonicalTemplateId === 'restaurant')) {
      throw new HttpsError('invalid-argument', `Identidad técnica no coincide con la plantilla oficial: ${templateId} vs ${template.canonicalTemplateId}`);
    }
  }

  const publicDef = PUBLIC_TEMPLATES.find(p => p.id === templateId);

  if (template.status !== undefined && !['published', 'draft'].includes(template.status)) {
    throw new HttpsError('invalid-argument', 'El estado de plantilla debe ser published o draft.');
  }
  if (template.demoEnabled !== undefined && typeof template.demoEnabled !== 'boolean') {
    throw new HttpsError('invalid-argument', 'La disponibilidad de demo debe ser booleana.');
  }
  if (template.demoEnabledConfigured !== undefined && typeof template.demoEnabledConfigured !== 'boolean') {
    throw new HttpsError('invalid-argument', 'La configuración explícita de demo debe ser booleana.');
  }
  if (template.demoEnabledConfigured === true && template.demoEnabled === undefined) {
    throw new HttpsError('invalid-argument', 'Indica si la demo debe habilitarse o deshabilitarse.');
  }
  if (template.status === 'published') {
    const requiredText = ['commercialName', 'cardSubtitle', 'description', 'detailDescription', 'targetAudience', 'problemSolved'];
    if (requiredText.some(field => typeof template[field] !== 'string' || !template[field].trim())
      || !Array.isArray(template.bullets) || !Array.isArray(template.features)
      || !Number.isFinite(Number(template.order))) {
      throw new HttpsError('failed-precondition', 'Completa el contenido comercial administrado antes de publicar la plantilla.');
    }
  }
  for (const [field, max] of Object.entries({
    commercialName: 100, cardSubtitle: 180, thumbnailAlt: 240, description: 500,
    detailDescription: 1200, targetAudience: 500, problemSolved: 500,
    diagnosticTitle: 120, diagnosticDescription: 600, implementationTitle: 120,
    implementationDescription: 600, badge: 80,
  })) {
    if (template[field] !== undefined && (typeof template[field] !== 'string' || template[field].length > max)) {
      throw new HttpsError('invalid-argument', `El campo ${field} supera el formato permitido.`);
    }
  }
  if (template.bullets !== undefined && (!Array.isArray(template.bullets) || template.bullets.length > 12
    || template.bullets.some(value => typeof value !== 'string' || !value.trim() || value.length > 120))) {
    throw new HttpsError('invalid-argument', 'La lista de capacidades breves no es válida.');
  }
  if (template.features !== undefined && (!Array.isArray(template.features) || template.features.length > 20
    || template.features.some(value => typeof value !== 'string' || !value.trim() || value.length > 180))) {
    throw new HttpsError('invalid-argument', 'La lista de características no es válida.');
  }
  if (template.thumbnailUrl !== undefined && (typeof template.thumbnailUrl !== 'string'
    || template.thumbnailUrl.length > 500
    || !(template.thumbnailUrl.startsWith('/') && !template.thumbnailUrl.startsWith('//')
      || /^https:\/\//i.test(template.thumbnailUrl)))) {
    throw new HttpsError('invalid-argument', 'La URL de imagen debe ser una ruta local o HTTPS.');
  }
  if (template.thumbnailFocalPoint !== undefined
    && !/^\d{1,3}%\s+\d{1,3}%$/.test(template.thumbnailFocalPoint)) {
    throw new HttpsError('invalid-argument', 'El punto focal de imagen no es válido.');
  }
  if (template.order !== undefined && (!Number.isSafeInteger(Number(template.order)) || Number(template.order) < 1)) {
    throw new HttpsError('invalid-argument', 'El orden debe ser un entero positivo.');
  }

  if (template.commercialMode !== undefined && !['specialized', 'self_service'].includes(template.commercialMode)) {
    throw new HttpsError('invalid-argument', 'La modalidad comercial de plantilla no es válida.');
  }
  const expectedCommercialMode = ['restaurant', 'distribution', 'nightclub', 'custom'].includes(templateId)
    ? 'specialized'
    : 'self_service';
  if (template.commercialMode !== undefined && template.commercialMode !== expectedCommercialMode) {
    throw new HttpsError('failed-precondition', 'La modalidad comercial debe respetar la categoría canónica de esta plantilla.');
  }

  if (template.commercialAvailability !== undefined) {
    if (!['available', 'coming_soon'].includes(template.commercialAvailability)) {
      throw new HttpsError('invalid-argument', 'Estado comercial de plantilla no válido.');
    }
    const technicallyAvailable = (publicDef?.provisioningStatus || publicDef?.status) === 'available';
    if (template.commercialAvailability === 'available' && !technicallyAvailable) {
      throw new HttpsError('failed-precondition', 'La plantilla aún no está habilitada técnicamente para contratación.');
    }
  }
  if (template.implementationBasePriceUSD !== undefined && template.implementationBasePriceUSD !== null) {
    const implementationBase = Number(template.implementationBasePriceUSD);
    if (!Number.isFinite(implementationBase) || implementationBase < 0) {
      throw new HttpsError('invalid-argument', 'El costo base de implementación debe ser cero o un importe positivo.');
    }
  }
  if (template.implementationBaseCurrency !== undefined && !['BOB', 'USD'].includes(template.implementationBaseCurrency)) {
    throw new HttpsError('invalid-argument', 'La moneda base de implementación debe ser BOB o USD.');
  }

  // Invariante de ruta técnica de demo: demoRoute y demoPath no son editables libremente por Admin
  if (publicDef) {
    if (template.demoRoute && template.demoRoute !== publicDef.demoPath) {
      throw new HttpsError('invalid-argument', `La ruta de demo técnica es inmutable: ${publicDef.demoPath}`);
    }
    if (template.demoPath && template.demoPath !== publicDef.demoPath) {
      throw new HttpsError('invalid-argument', `La ruta de demo técnica es inmutable: ${publicDef.demoPath}`);
    }
  }

  const templateRef = db.doc(`platformTemplates/${templateId}`);
  const templateSnap = await templateRef.get();
  const previousTemplate = templateSnap.data() || {};
  if ((template.status !== undefined && template.status !== previousTemplate.status
    || template.demoEnabled !== undefined && template.demoEnabled !== previousTemplate.demoEnabled
    || template.demoEnabledConfigured !== undefined && template.demoEnabledConfigured !== previousTemplate.demoEnabledConfigured)
    && !actor.permissions.includes('plans.manage')) {
    throw new HttpsError('permission-denied', 'El operador puede editar contenido, pero no publicar plantillas ni habilitar demos.');
  }
  const commercialFields = ['commercialMode', 'commercialAvailability', 'implementationBasePriceUSD', 'implementationBaseCurrency'];
  if (commercialFields.some(field => template[field] !== undefined && template[field] !== previousTemplate[field])
    && !actor.permissions.includes('plans.manage')) {
    throw new HttpsError('permission-denied', 'El operador puede editar contenido, pero no precios ni disponibilidad comercial.');
  }
  const primaryActionLabel = templateId === 'custom' ? 'Cotizar a medida'
    : ['hamburger', 'retail'].includes(templateId) ? 'Ver planes' : 'Solicitar implementación';
  const editableFields = [
    'commercialName', 'cardSubtitle', 'thumbnailUrl', 'thumbnailAlt', 'thumbnailFocalPoint',
    'description', 'detailDescription', 'targetAudience', 'problemSolved', 'bullets', 'features',
    'badge', 'status', 'order', 'commercialMode', 'commercialAvailability', 'implementationBasePriceUSD', 'implementationBaseCurrency',
    'diagnosticTitle', 'diagnosticDescription', 'implementationTitle', 'implementationDescription',
    'demoEnabled', 'demoEnabledConfigured',
  ];
  const edits = Object.fromEntries(editableFields.filter(field => Object.hasOwn(template, field)).map(field => [field, template[field]]));
  const payload = {
    ...previousTemplate,
    ...edits,
    id: templateId,
    templateId,
    canonicalTemplateId: publicDef ? publicDef.id : null,
    demoRoute: publicDef ? publicDef.demoPath : '',
    demoPath: publicDef ? publicDef.demoPath : '',
    primaryActionLabel,
    demoEnabled: templateId === 'custom' ? false : (
      (publicDef?.demoStatus || publicDef?.status) === 'available'
        && (template.demoEnabled ?? previousTemplate.demoEnabled ?? false) === true
    ),
    demoEnabledConfigured: templateId !== 'custom'
      && (previousTemplate.demoEnabledConfigured === true || template.demoEnabledConfigured === true),
    commercialMode: template.commercialMode || templateSnap.data()?.commercialMode || (['restaurant', 'distribution', 'nightclub'].includes(templateId) ? 'specialized' : 'self_service'),
    commercialAvailability: template.commercialAvailability || templateSnap.data()?.commercialAvailability || 'coming_soon',
    implementationBasePriceUSD: template.implementationBasePriceUSD !== undefined
      ? template.implementationBasePriceUSD
      : (templateSnap.data()?.implementationBasePriceUSD ?? null),
    implementationBaseCurrency: template.implementationBaseCurrency
      || previousTemplate.implementationBaseCurrency
      || (previousTemplate.implementationBasePriceUSD !== undefined && previousTemplate.implementationBasePriceUSD !== null ? 'USD' : 'BOB'),
    updatedBy: actor.uid,
    createdAt: previousTemplate.createdAt || FieldValue.serverTimestamp(),
  };
  const now = FieldValue.serverTimestamp();
  if (template.status === 'published') {
    payload.publishedAt = templateSnap.exists && templateSnap.data().publishedAt ? templateSnap.data().publishedAt : now;
    payload.publishedBy = actor.uid;
  }

  const refreshPublicSnapshot = template.status === 'published'
    || previousTemplate.status === 'published'
    || template.demoEnabledConfigured === true
    || previousTemplate.demoEnabledConfigured === true;
  const revision = await commitVersionedCommercialRecord(db, {
    ref: templateRef,
    expected,
    payload,
    actor,
    action: templateSnap.exists ? 'template.update' : 'template.create',
    reason: 'Guardado de configuración comercial de plantilla',
    metadata: {
      templateId,
      name: template.commercialName,
      status: template.status,
      order: Number.isFinite(Number(template.order)) ? Number(template.order) : null,
      commercialAvailability: template.commercialAvailability || 'coming_soon',
      commercialMode: template.commercialMode || null,
      implementationBasePriceUSD: template.implementationBasePriceUSD ?? null,
    },
    refreshPublicSnapshot,
  });
  return { success: true, templateId, revision };
}

async function saveExtra(db, request) {
  const actor = await platformActor(db, request, 'content.manage');
  const expected = expectedRevision(request);
  const extra = request.data?.extra;
  if (!extra || typeof extra !== 'object' || !extra.id) {
    throw new HttpsError('invalid-argument', 'Datos de servicio extra inválidos.');
  }
  const extraId = cleanText(extra.id, 'ID de extra', 1, 100);
  const allowedFields = new Set(['id', 'title', 'category', 'shortDescription', 'referencePriceLabel', 'referenceAmountBOB', 'pricingType', 'iconKey', 'applicableTemplates', 'capabilityAdjustments', 'status', 'order', 'revision', 'createdAt', 'updatedAt', 'updatedBy', 'publishedAt', 'publishedBy']);
  if (Object.keys(extra).some(key => !allowedFields.has(key))) throw new HttpsError('invalid-argument', 'El extra contiene campos fuera del contrato editable.');
  if (extra.category !== undefined && !['custom', 'marketing', 'branding', 'support', 'automation', 'consulting'].includes(extra.category)) throw new HttpsError('invalid-argument', 'La categoría del extra no es válida.');
  if (extra.iconKey !== undefined && !['megaphone', 'palette', 'headset', 'zap', 'code'].includes(extra.iconKey)) throw new HttpsError('invalid-argument', 'El icono del extra no es válido.');
  if (extra.capabilityAdjustments !== undefined) normalizeCapabilityAdjustments(extra.capabilityAdjustments);
  if (extra.order !== undefined && (!Number.isSafeInteger(Number(extra.order)) || Number(extra.order) < 1)) throw new HttpsError('invalid-argument', 'El orden del extra debe ser un entero positivo.');
  if (extra.referenceAmountBOB !== undefined && extra.referenceAmountBOB !== null) {
    const amountBob = Number(extra.referenceAmountBOB);
    if (!Number.isFinite(amountBob) || amountBob < 0 || amountBob > 1000000) {
      throw new HttpsError('invalid-argument', 'El importe referencial en Bs debe ser cero o un importe positivo válido.');
    }
  }
  for (const [field, max] of Object.entries({ title: 120, shortDescription: 360, referencePriceLabel: 120 })) {
    if (extra[field] !== undefined && (typeof extra[field] !== 'string' || extra[field].length > max)) throw new HttpsError('invalid-argument', `El campo ${field} supera el formato permitido.`);
  }
  if (extra.status !== undefined && !['published', 'draft'].includes(extra.status)) {
    throw new HttpsError('invalid-argument', 'El estado del extra debe ser published o draft.');
  }
  if (extra.applicableTemplates !== undefined && extra.applicableTemplates !== 'all'
    && (!Array.isArray(extra.applicableTemplates) || extra.applicableTemplates.length === 0
      || extra.applicableTemplates.some(templateId => !COMMERCIAL_PLAN_TEMPLATE_IDS.includes(templateId)))) {
    throw new HttpsError('invalid-argument', 'Las plantillas aplicables al extra no son válidas.');
  }
  if (extra.status === 'published'
    && (typeof extra.title !== 'string' || !extra.title.trim()
      || typeof extra.shortDescription !== 'string' || !extra.shortDescription.trim()
      || !['recurring', 'one_time', 'custom_quote'].includes(extra.pricingType))) {
    throw new HttpsError('failed-precondition', 'Completa los datos comerciales del extra antes de publicarlo.');
  }
  if (extra.status === 'published' && extra.capabilityAdjustments
    && (extra.capabilityAdjustments.activeUsers > 0 || extra.capabilityAdjustments.activeProducts > 0)
    && !actor.permissions.includes('plans.manage')) {
    throw new HttpsError('permission-denied', 'Solo un operador con gestión de planes puede publicar ampliaciones técnicas.');
  }
  const extraRef = db.doc(`platformExtras/${extraId}`);
  const extraSnap = await extraRef.get();
  const previousExtra = extraSnap.data() || {};
  if (extra.status !== undefined && extra.status !== previousExtra.status && !actor.permissions.includes('plans.manage')) {
    throw new HttpsError('permission-denied', 'El operador no puede publicar ni despublicar servicios comerciales.');
  }
  const commercialFields = ['referencePriceLabel', 'referenceAmountBOB', 'pricingType', 'applicableTemplates', 'status'];
  if (commercialFields.some(field => extra[field] !== undefined
    && JSON.stringify(extra[field]) !== JSON.stringify(previousExtra[field]))
    && !actor.permissions.includes('plans.manage')) {
    throw new HttpsError('permission-denied', 'El operador puede editar contenido, pero no precios ni publicación comercial de extras.');
  }
  const safeExtra = Object.fromEntries([...allowedFields].filter(field => Object.hasOwn(extra, field)
    && !['revision', 'createdAt', 'updatedAt', 'updatedBy', 'publishedAt', 'publishedBy'].includes(field))
    .map(field => [field, extra[field]]));
  const payload = {
    ...previousExtra,
    ...safeExtra,
    updatedBy: actor.uid,
    createdAt: previousExtra.createdAt || FieldValue.serverTimestamp(),
  };
  const revision = await commitVersionedCommercialRecord(db, {
    ref: extraRef,
    expected,
    payload,
    actor,
    action: extraSnap.exists ? 'extra.update' : 'extra.create',
    reason: 'Guardado de servicio comercial extra',
    metadata: { extraId, title: extra.title, status: extra.status, pricingType: extra.pricingType },
    refreshPublicSnapshot: extra.status === 'published' || previousExtra.status === 'published',
  });
  return { success: true, extraId, revision };
}

async function deleteExtra(db, request) {
  const actor = await platformActor(db, request, 'content.manage');
  const expected = expectedRevision(request);
  const extraId = cleanText(request.data?.extraId, 'ID de extra', 1, 100);
  const extraRef = db.doc(`platformExtras/${extraId}`);
  const extraSnap = await extraRef.get();
  if (!extraSnap.exists) {
    throw new HttpsError('not-found', 'Servicio extra no encontrado.');
  }

  await commitVersionedCommercialRecord(db, {
    ref: extraRef, expected, payload: {}, actor, action: 'extra.delete',
    reason: 'Eliminación de servicio comercial extra', metadata: { extraId }, remove: true,
    refreshPublicSnapshot: extraSnap.data().status === 'published',
  });
  return { success: true, extraId };
}

async function saveLandingContent(db, request) {
  const actor = await platformActor(db, request, 'content.manage');
  const expected = expectedRevision(request);
  const content = request.data?.content;
  if (!content || typeof content !== 'object') {
    throw new HttpsError('invalid-argument', 'Contenido de landing inválido.');
  }
  const landingRef = db.doc('platformConfig/publicLanding');
  const previousLanding = await landingRef.get();
  if (content.status !== undefined && content.status !== previousLanding.data()?.status
    && !actor.permissions.includes('plans.manage')) {
    throw new HttpsError('permission-denied', 'El operador puede editar contenido, pero no publicar ni retirar la landing.');
  }
  const allowedFields = new Set(['revision', 'heroTagline', 'heroTitle', 'heroSubtitle', 'heroCtaPrimary', 'heroCtaSecondary', 'officialWhatsAppNumber', 'officialWhatsAppDisplay', 'defaultCustomDevMessage', 'valueStripMetrics', 'sectionTitles', 'status', 'createdAt', 'updatedAt', 'updatedBy', 'publishedAt', 'publishedBy']);
  if (Object.keys(content).some(key => !allowedFields.has(key))) throw new HttpsError('invalid-argument', 'El contenido de landing contiene campos fuera del contrato editorial.');
  const textLimits = { heroTagline: 120, heroTitle: 220, heroSubtitle: 500, heroCtaPrimary: 100, heroCtaSecondary: 100, officialWhatsAppNumber: 20, officialWhatsAppDisplay: 30, defaultCustomDevMessage: 500 };
  for (const [field, max] of Object.entries(textLimits)) {
    if (content[field] !== undefined && (typeof content[field] !== 'string' || content[field].length > max)) throw new HttpsError('invalid-argument', `El campo ${field} supera el formato permitido.`);
  }
  if (content.status !== undefined && !['published', 'draft'].includes(content.status)) throw new HttpsError('invalid-argument', 'El estado del contenido de landing no es válido.');
  if (content.sectionTitles !== undefined && (!content.sectionTitles || typeof content.sectionTitles !== 'object'
    || Object.keys(content.sectionTitles).some(key => !['catalog', 'catalogSubtitle', 'pricing', 'pricingSubtitle', 'onboarding', 'onboardingSubtitle', 'tutorials', 'tutorialsSubtitle', 'extras', 'extrasSubtitle'].includes(key)))) {
    throw new HttpsError('invalid-argument', 'Los títulos de sección no coinciden con el esquema público.');
  }
  if (content.sectionTitles !== undefined && Object.values(content.sectionTitles).some(value => typeof value !== 'string' || value.length > 260)) throw new HttpsError('invalid-argument', 'Un título de sección supera la longitud permitida.');
  if (content.valueStripMetrics !== undefined && (!Array.isArray(content.valueStripMetrics) || content.valueStripMetrics.length > 8
    || content.valueStripMetrics.some(item => !item || typeof item !== 'object'
      || typeof item.label !== 'string' || item.label.length > 80
      || typeof item.value !== 'string' || item.value.length > 120
      || typeof item.detail !== 'string' || item.detail.length > 240))) {
    throw new HttpsError('invalid-argument', 'Las métricas del bloque de valor no tienen el formato permitido.');
  }
  const safeContent = Object.fromEntries([...allowedFields].filter(field => Object.hasOwn(content, field)
    && !['revision', 'createdAt', 'updatedAt', 'updatedBy', 'publishedAt', 'publishedBy'].includes(field))
    .map(field => [field, content[field]]));
  const payload = { ...previousLanding.data(), ...safeContent, updatedBy: actor.uid };
  const revision = await commitVersionedCommercialRecord(db, {
    ref: landingRef, expected, payload, actor, action: 'landing.update',
    reason: 'Actualización de textos y configuración editorial de la landing pública',
    refreshPublicSnapshot: content.status === 'published' || previousLanding.data()?.status === 'published',
  });
  return { success: true, revision };
}

async function saveMediaAsset(db, request) {
  const actor = await platformActor(db, request, 'content.manage');
  const expected = expectedRevision(request);
  const asset = request.data?.asset;
  if (!asset || typeof asset !== 'object' || !asset.id) {
    throw new HttpsError('invalid-argument', 'Datos de asset multimedia inválidos.');
  }
  const assetId = cleanText(asset.id, 'ID de asset', 1, 100);
  const allowedFields = new Set(['id', 'name', 'url', 'category', 'recommendedTemplate', 'focalPointDefault', 'status', 'revision', 'createdAt', 'updatedAt', 'updatedBy', 'publishedAt', 'publishedBy']);
  if (Object.keys(asset).some(key => !allowedFields.has(key))) throw new HttpsError('invalid-argument', 'El asset contiene campos fuera del contrato multimedia.');
  if (asset.name !== undefined) cleanText(asset.name, 'Nombre de asset', 1, 120);
  if (asset.url !== undefined && (typeof asset.url !== 'string' || asset.url.length > 500
    || !(asset.url.startsWith('/') && !asset.url.startsWith('//') || /^https:\/\//i.test(asset.url)))) {
    throw new HttpsError('invalid-argument', 'La URL de imagen debe ser una ruta local o HTTPS.');
  }
  if (asset.category !== undefined && !['showcase', 'brand', 'icon'].includes(asset.category)) throw new HttpsError('invalid-argument', 'La categoría multimedia no es válida.');
  if (asset.status !== undefined && !['published', 'draft'].includes(asset.status)) throw new HttpsError('invalid-argument', 'El estado de publicación del asset no es válido.');
  const assetRef = db.doc(`platformMedia/${assetId}`);
  const previousAsset = await assetRef.get();
  const previousAssetData = previousAsset.data() || {};
  if (asset.status !== undefined && asset.status !== previousAssetData.status && !actor.permissions.includes('plans.manage')) {
    throw new HttpsError('permission-denied', 'El operador no puede publicar ni despublicar assets multimedia.');
  }
  const safeAsset = Object.fromEntries([...allowedFields].filter(field => Object.hasOwn(asset, field)
    && !['revision', 'createdAt', 'updatedAt', 'updatedBy', 'publishedAt', 'publishedBy'].includes(field))
    .map(field => [field, asset[field]]));
  const payload = {
    ...previousAsset.data(),
    ...safeAsset,
    updatedBy: actor.uid,
    createdAt: previousAsset.data()?.createdAt || FieldValue.serverTimestamp(),
  };
  const revision = await commitVersionedCommercialRecord(db, {
    ref: assetRef, expected, payload, actor, action: 'media.save',
    reason: 'Registro o actualización de asset multimedia',
    metadata: { assetId, name: asset.name, url: asset.url },
    refreshPublicSnapshot: asset.status === 'published' || previousAsset.data()?.status === 'published',
  });
  return { success: true, assetId, revision };
}

async function deleteMediaAsset(db, request) {
  const actor = await platformActor(db, request, 'content.manage');
  const expected = expectedRevision(request);
  const assetId = cleanText(request.data?.assetId, 'ID de asset', 1, 100);
  const assetRef = db.doc(`platformMedia/${assetId}`);
  const assetSnap = await assetRef.get();
  if (!assetSnap.exists) {
    throw new HttpsError('not-found', 'Asset multimedia no encontrado.');
  }

  await commitVersionedCommercialRecord(db, {
    ref: assetRef, expected, payload: {}, actor, action: 'media.delete',
    reason: 'Eliminación de asset multimedia de la vitrina', metadata: { assetId }, remove: true,
    refreshPublicSnapshot: assetSnap.data().status === 'published',
  });
  return { success: true, assetId };
}

async function saveExchangeRateConfig(db, request) {
  const actor = await platformActor(db, request);
  if (actor.operator.role !== 'platform_owner') {
    throw new HttpsError('permission-denied', 'Solo Platform Owner puede configurar el tipo de cambio referencial.');
  }
  const expected = expectedRevision(request);
  const input = request.data?.exchangeRate;
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new HttpsError('invalid-argument', 'Datos de tipo de cambio inválidos.');
  }
  const status = input.status;
  if (!['valid', 'outdated', 'pending'].includes(status)) {
    throw new HttpsError('invalid-argument', 'El estado del tipo de cambio debe ser valid, outdated o pending.');
  }
  const parsedRate = input.rateBsPerUsd === null || input.rateBsPerUsd === undefined || input.rateBsPerUsd === ''
    ? null
    : Number(input.rateBsPerUsd);
  if (parsedRate !== null && (!Number.isFinite(parsedRate) || parsedRate <= 0 || parsedRate > 1000)) {
    throw new HttpsError('invalid-argument', 'El tipo de cambio referencial debe ser un número positivo menor o igual a 1.000 Bs/USD.');
  }
  const source = typeof input.source === 'string' ? input.source.trim().slice(0, 140) : '';
  const effectiveAtRaw = typeof input.effectiveAt === 'string' ? input.effectiveAt.trim() : '';
  let effectiveAt = null;
  if (effectiveAtRaw) {
    const parsedTime = Date.parse(effectiveAtRaw);
    if (!Number.isFinite(parsedTime)) {
      throw new HttpsError('invalid-argument', 'La fecha y hora de vigencia del tipo de cambio no es válida.');
    }
    effectiveAt = new Date(parsedTime).toISOString();
  }
  if (status === 'valid') {
    if (parsedRate === null) {
      throw new HttpsError('invalid-argument', 'Ingresa un tipo de cambio Bs por USD válido antes de marcarlo como vigente.');
    }
    if (!source) {
      throw new HttpsError('invalid-argument', 'Indica la fuente del tipo de cambio antes de marcarlo como vigente.');
    }
    if (!effectiveAt) {
      throw new HttpsError('invalid-argument', 'Indica la fecha y hora de vigencia del tipo de cambio.');
    }
  }
  const rateBsPerUsd = parsedRate !== null ? Math.round(parsedRate * 10000) / 10000 : null;
  const updatedByEmail = typeof request.auth?.token?.email === 'string' ? request.auth.token.email : null;
  const ref = db.doc('platformConfig/exchangeRate');
  const payload = {
    rateBsPerUsd,
    source,
    effectiveAt,
    status,
    updatedBy: actor.uid,
    updatedByEmail,
  };
  const revision = await commitVersionedCommercialRecord(db, {
    ref,
    expected,
    payload,
    actor,
    action: 'platform.commercial.exchange_rate.updated',
    reason: 'Configuración administrativa de tipo de cambio referencial Bs/USD',
    metadata: {
      status,
      rateBsPerUsd,
      source,
      effectiveAt,
    },
    refreshPublicSnapshot: true,
  });
  return {
    success: true,
    revision,
    exchangeRate: {
      ...payload,
      updatedAt: new Date().toISOString(),
      revision,
    },
  };
}

async function seedPlatformConfig(db, request) {
  const actor = await platformActor(db, request);
  if (!['platform_owner', 'platform_admin'].includes(actor.operator.role)) {
    throw new HttpsError('permission-denied', 'La inicialización requiere Platform Owner o Platform Admin.');
  }
  const defaults = request.data?.defaults;
  if (!defaults || typeof defaults !== 'object') {
    throw new HttpsError('invalid-argument', 'Estructura por defecto requerida.');
  }

  const now = FieldValue.serverTimestamp();
  const candidates = [];
  if (defaults.landingContent) {
    candidates.push({ ref: db.doc('platformConfig/publicLanding'), data: {
      ...defaults.landingContent,
      status: 'published',
      publishedAt: now,
      publishedBy: actor.uid,
      updatedAt: now,
      updatedBy: actor.uid,
    } });
  }

  // Collect approved seed candidates first. The transaction below creates only
  // records that are still absent, so a concurrent Admin edit always wins.
  if (Array.isArray(defaults.templates)) {
    for (const tpl of defaults.templates) {
      if (!tpl.id || !COMMERCIAL_TEMPLATE_IDS.includes(tpl.id)) continue;
      const ref = db.doc(`platformTemplates/${tpl.id}`);
      const templateStatus = tpl.status === 'published' ? 'published' : 'draft';
      const docData = {
        ...tpl,
        id: tpl.id,
        status: templateStatus,
        updatedAt: now,
        updatedBy: actor.uid,
      };
      if (templateStatus === 'published') {
        docData.publishedAt = now;
        docData.publishedBy = actor.uid;
      }
      candidates.push({ ref, data: docData });
    }
  }

  // Media
  if (Array.isArray(defaults.mediaAssets)) {
    for (const m of defaults.mediaAssets) {
      if (!m.id) continue;
      const ref = db.doc(`platformMedia/${m.id}`);
      candidates.push({ ref, data: {
          ...m,
          status: 'published',
          publishedAt: now,
          publishedBy: actor.uid,
          updatedAt: now,
          updatedBy: actor.uid,
        } });
    }
  }

  // Plans (Draft)
  if (Array.isArray(defaults.plans)) {
    for (const p of defaults.plans) {
      if (!p.id || !COMMERCIAL_PLAN_TEMPLATE_IDS.includes(p.templateId)) continue;
      const ref = db.doc(`platformPlans/${p.id}`);
      candidates.push({ ref, data: {
          ...p,
          id: p.id,
          planKind: p.planKind === 'free' ? 'free' : 'paid',
          status: 'draft',
          updatedAt: now,
          updatedBy: actor.uid,
        } });
    }
  }

  // Seeded extras are never published: a human owner/admin must review them.
  if (Array.isArray(defaults.extras)) {
    for (const e of defaults.extras) {
      if (!e.id) continue;
      const ref = db.doc(`platformExtras/${e.id}`);
      candidates.push({ ref, data: {
          ...e,
          status: 'draft',
          updatedAt: now,
          updatedBy: actor.uid,
        } });
    }
  }

  // Deduplicate paths before reading; only create operations are staged.
  const uniqueCandidates = [...new Map(candidates.map(candidate => [candidate.ref.path, candidate])).values()];
  const createdDocumentCount = await db.runTransaction(async tx => {
    const snapshots = await Promise.all(uniqueCandidates.map(candidate => tx.get(candidate.ref)));
    let created = 0;
    snapshots.forEach((snapshot, index) => {
      if (!snapshot.exists) {
        tx.create(uniqueCandidates[index].ref, uniqueCandidates[index].data);
        created += 1;
      }
    });
    auditPlatform(db, tx, actor, 'platform.config.seed', {
      resource: 'platformConfig/publicLanding',
      reason: 'Inicialización de configuración oficial por defecto',
      metadata: { createdDocumentCount: created },
    });
    return created;
  });

  if (createdDocumentCount > 0) {
    await commercialOnboarding.commitPublicCatalogMutation(db, db.batch());
  } else {
    // A concurrent or repeated seed may have created the source documents;
    // rebuild the snapshot without advancing an unchanged revision.
    await commercialOnboarding.refreshPublicCommercialCatalogSnapshot(db);
  }
  return { success: true, message: 'Configuración oficial inicializada en Firestore con trazabilidad server-authoritative.' };
}

async function platformGateway(db, request, auth = null) {
  switch (request.data?.action) {
    case 'listAssistedTenantTemplates': return assistedTenantProvisioning.listAssistedTenantTemplates(db, request);
    case 'createAssistedTenant': return assistedTenantProvisioning.createAssistedTenant(db, auth, request);
    case 'listCommercialIntents': return commercialOnboarding.listCommercialIntents(db, request);
    case 'prepareCommercialProposal': return commercialOnboarding.prepareCommercialProposal(db, request);
    case 'updateCommercialIntentStatus': return commercialOnboarding.updateCommercialIntentStatus(db, request);
    case 'createManualCommercialIntent': return commercialBilling.createManualCommercialIntent(db, request);
    case 'saveCommercialQuote': return commercialBilling.saveCommercialQuote(db, request);
    case 'offerCommercialQuote': return commercialBilling.offerCommercialQuote(db, request);
    case 'withdrawCommercialQuote': return commercialBilling.withdrawCommercialQuote(db, request);
    case 'recordCommercialAcceptance': return commercialBilling.recordCommercialAcceptance(db, request);
    case 'createCommercialContract': return commercialBilling.createCommercialContract(db, request);
    case 'recordManualPaymentReference': return commercialBilling.recordManualPaymentReference(db, request);
    case 'confirmManualPayment': return commercialBilling.confirmManualPayment(db, request);
    case 'rejectManualPayment': return commercialBilling.rejectManualPayment(db, request);
    case 'createRenewalCharge': return commercialBilling.createRenewalCharge(db, request);
    case 'requestSubscriptionPlanChange': return commercialBilling.requestSubscriptionPlanChange(db, request);
    case 'listPublishedBillingPlans': return commercialBilling.listPublishedBillingPlans(db, request);
    case 'changeSubscriptionStatus': return commercialBilling.changeSubscriptionStatus(db, request);
    case 'listBillingRecords': return commercialBilling.listBillingRecords(db, request);
    case 'reactivateSuspendedSubscription': return commercialBilling.reactivateSuspendedSubscription(db, request);
    case 'getManualPaymentMethods': return commercialBilling.getManualPaymentMethods(db, request);
    case 'saveManualPaymentMethods': return commercialBilling.saveManualPaymentMethods(db, request);
    case 'getCommercialInitialPaymentInstructions': return commercialBilling.getCommercialInitialPaymentInstructions(db, request);
    case 'getBillingRenewalNoticePolicy': return commercialBilling.getBillingRenewalNoticePolicy(db, request);
    case 'saveBillingRenewalNoticePolicy': return commercialBilling.saveBillingRenewalNoticePolicy(db, request);
    case 'addBillingInternalNote': return commercialBilling.addBillingInternalNote(db, request);
    case 'listBillingInternalNotes': return commercialBilling.listBillingInternalNotes(db, request);
    case 'correctBillingCharge': return commercialBilling.correctBillingCharge(db, request);
    case 'validateOperator': return validateOperator(db, request);
    case 'listTenants': return listTenants(db, request);
    case 'tenantDetail': return tenantDetail(db, request);
    case 'listTemplates': return listTemplates(db, request);
    case 'listOperators': return listOperators(db, request);
    case 'manageOperator': return manageOperator(db, request);
    case 'publishPlan': return publishPlan(db, request);
    case 'savePlan': return savePlan(db, request);
    case 'deletePlan': return deletePlan(db, request);
    case 'saveTemplate': return saveTemplate(db, request);
    case 'saveExtra': return saveExtra(db, request);
    case 'deleteExtra': return deleteExtra(db, request);
    case 'saveLandingContent': return saveLandingContent(db, request);
    case 'saveExchangeRateConfig': return saveExchangeRateConfig(db, request);
    case 'saveMediaAsset': return saveMediaAsset(db, request);
    case 'deleteMediaAsset': return deleteMediaAsset(db, request);
    case 'seedPlatformConfig': return seedPlatformConfig(db, request);
    case 'getPlatformStats': return getPlatformStats(db, request);
    case 'beginSupport': return beginSupport(db, request);
    case 'supportContext': return supportContext(db, request);
    case 'elevateSupport': return elevateSupport(db, request);
    case 'supportUpdateSettings': return supportUpdateSettings(db, request);
    case 'endSupport': return endSupport(db, request);
    case 'queryAudit': return queryAudit(db, request);
    default: throw new HttpsError('invalid-argument', 'Acción Platform no reconocida.');
  }
}

module.exports = {
  platformGateway,
  listAssistedTenantTemplates: assistedTenantProvisioning.listAssistedTenantTemplates,
  createAssistedTenant: assistedTenantProvisioning.createAssistedTenant,
  listCommercialIntents: commercialOnboarding.listCommercialIntents,
  prepareCommercialProposal: commercialOnboarding.prepareCommercialProposal,
  updateCommercialIntentStatus: commercialOnboarding.updateCommercialIntentStatus,
  commercialBilling,
  validateOperator,
  listTenants,
  tenantDetail,
  listTemplates,
  listOperators,
  manageOperator,
  publishPlan,
  savePlan,
  deletePlan,
  saveTemplate,
  saveExtra,
  deleteExtra,
  saveLandingContent,
  saveExchangeRateConfig,
  saveMediaAsset,
  deleteMediaAsset,
  seedPlatformConfig,
  getPlatformStats,
  beginSupport,
  supportContext,
  elevateSupport,
  supportUpdateSettings,
  endSupport,
  queryAudit,
  OFFICIAL_COMMERCIAL_TEMPLATES: COMMERCIAL_TEMPLATE_IDS,
  PLAN_ELIGIBLE_TEMPLATE_IDS: COMMERCIAL_PLAN_TEMPLATE_IDS,
};
