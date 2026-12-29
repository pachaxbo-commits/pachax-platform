import type {
  PrinterAdapter,
  PrinterConnectionType,
  PrinterProfile,
  PrintJobPayload,
  PrintResult,
  PrintTransportPayload,
} from '../../types/printing.ts'

const escapeHtml = (val: unknown): string =>
  String(val ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

export function printHtmlViaBrowser(html: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      // Entorno de prueba / node sin DOM: éxito inmediato
      resolve(true)
      return
    }

    const iframe = document.createElement('iframe')
    iframe.style.position = 'fixed'
    iframe.style.top = '-9999px'
    iframe.style.left = '-9999px'
    iframe.style.width = '0px'
    iframe.style.height = '0px'
    iframe.style.border = 'none'
    document.body.appendChild(iframe)

    const doc = iframe.contentWindow?.document || iframe.contentDocument
    if (!doc) {
      if (iframe.parentNode) document.body.removeChild(iframe)
      resolve(false)
      return
    }

    doc.open()
    doc.write(html)
    doc.close()

    const cleanup = () => {
      try {
        if (iframe.parentNode) document.body.removeChild(iframe)
      } catch {}
    }

    const decoded = Array.from(doc.images, image => image.decode().catch(() => undefined))
    void Promise.race([Promise.all(decoded), new Promise(done => setTimeout(done, 3500))]).then(() => {
      try {
        iframe.contentWindow?.focus()
        iframe.contentWindow?.print()
        setTimeout(() => {
          cleanup()
          resolve(true)
        }, 800)
      } catch {
        cleanup()
        resolve(false)
      }
    })
  })
}

export function buildKitchenTicketHtml(
  payload: PrintJobPayload,
  paperWidth: '58mm' | '80mm' = '80mm',
  areaLabel: string = 'COCINA'
): string {
  const contentWidth = paperWidth === '58mm' ? '48mm' : '72mm'
  const timeStr = payload.createdIso ? new Date(payload.createdIso).toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' }) : ''
  const isReprint = payload.isCopy === true

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Comanda ${escapeHtml(areaLabel)} #${escapeHtml(payload.displayNumber || '')}</title>
  <style>
    @page { size: ${paperWidth} auto; margin: 3mm; }
    @media print { body { width: 100%; margin: 0; } }
    body {
      width: ${contentWidth};
      margin: 0 auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
      font-size: 13px;
      line-height: 1.35;
      color: #000;
      padding: 2mm 0;
    }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .bold { font-weight: bold; }
    .headline { font-size: 18px; margin: 4px 0; }
    .subhead { font-size: 14px; margin: 2px 0; }
    .separator { border-top: 1px dashed #000; margin: 6px 0; }
    .item-row { display: flex; align-items: flex-start; justify-content: space-between; margin: 4px 0; }
    .item-qty { font-weight: bold; min-width: 28px; }
    .item-name { flex: 1; font-weight: bold; }
    .item-note { font-size: 11px; margin-left: 28px; font-style: italic; }
    .reprint-badge { font-size: 15px; font-weight: 900; letter-spacing: 1px; }
  </style>
</head>
<body>
  ${isReprint ? '<div class="text-center bold reprint-badge">*** REIMPRESIÓN / COPIA ***</div><div class="separator"></div>' : ''}
  <div class="text-center bold headline">COMANDA - ${escapeHtml(areaLabel.toUpperCase())}${payload.displayNumber ? ` #${escapeHtml(payload.displayNumber)}` : ''}</div>
  ${payload.restaurantName ? `<div class="text-center bold subhead">${escapeHtml(payload.restaurantName)}</div>` : ''}
  <div class="separator"></div>
  ${payload.tableInfo ? `<div><span class="bold">DESTINO / MESA:</span> ${escapeHtml(payload.tableInfo)}</div>` : ''}
  ${payload.fulfillmentType ? `<div><span class="bold">TIPO:</span> ${escapeHtml(payload.fulfillmentType.toUpperCase())}</div>` : ''}
  <div><span class="bold">HORA:</span> ${escapeHtml(timeStr)}</div>
  ${payload.customerName && payload.customerName !== 'Cliente' ? `<div><span class="bold">RESPONSABLE / CLIENTE:</span> ${escapeHtml(payload.customerName)}</div>` : ''}
  <div class="separator"></div>
  <div class="bold" style="margin-bottom: 4px;">PRODUCTOS:</div>
  ${payload.items.map(item => `
    <div class="item-row">
      <span class="item-qty">${escapeHtml(item.quantity)}x</span>
      <span class="item-name">${escapeHtml(item.name)}</span>
    </div>
    ${item.modifiersText && item.modifiersText.length > 0 ? item.modifiersText.map(mod => `<div class="item-note">[!] ${escapeHtml(mod)}</div>`).join('') : ''}
    ${item.note ? `<div class="item-note">OBS: ${escapeHtml(item.note)}</div>` : ''}
  `).join('')}
  <div class="separator"></div>
  ${payload.showManagedBy !== false ? '<div class="text-center" style="font-size: 10px; margin-top: 6px;">PACHAX Platform</div>' : ''}
</body>
</html>`
}

export function buildReceiptHtml(payload: PrintJobPayload, paperWidth: '58mm' | '80mm' = '80mm'): string {
  const contentWidth = paperWidth === '58mm' ? '48mm' : '72mm'
  const timeStr = payload.createdIso ? new Date(payload.createdIso).toLocaleString('es-BO') : ''
  const isReprint = payload.isCopy === true

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Ticket #${escapeHtml(payload.displayNumber || '')}</title>
  <style>
    @page { size: ${paperWidth} auto; margin: 3mm; }
    @media print { body { max-width: 100%; } }
    body {
      width: ${contentWidth};
      margin: 0 auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
      font-size: 12px;
      line-height: 1.35;
      color: #000;
      padding: 2mm 0;
    }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .bold { font-weight: bold; }
    .headline { font-size: 16px; margin: 2px 0; }
    .separator { border-top: 1px dashed #000; margin: 5px 0; }
    .flex-row { display: flex; justify-content: space-between; }
    .item-line { margin: 3px 0; }
    body { overflow-wrap: anywhere; }
    .reprint-badge { font-size: 13px; font-weight: 900; }
  </style>
</head>
<body>
  ${isReprint ? '<div class="text-center bold reprint-badge">*** REIMPRESION - COPIA ***</div><div class="separator"></div>' : ''}
  ${payload.logoUrl ? `<div class="text-center" style="margin-bottom: 4px;"><img src="${escapeHtml(payload.logoUrl)}" alt="Logo" style="width: ${Math.min(72, Math.max(1, Number(payload.logoWidthMm) || 45))}mm; max-width: 100%; max-height: 36mm; height: auto; image-rendering: pixelated; margin: 0 auto; display: block; object-fit: contain;" onerror="this.style.display='none'" /></div>` : ''}
  <div class="text-center bold headline">${escapeHtml(payload.restaurantName || 'PACHAX')}</div>
  ${payload.branchName ? `<div class="text-center">${escapeHtml(payload.branchName)}</div>` : ''}
  ${payload.headerDetails?.length ? payload.headerDetails.map(d => `<div class="text-center" style="font-size: 10px;">${escapeHtml(d)}</div>`).join('') : ''}
  ${payload.branchAddress ? `<div class="text-center" style="font-size: 10px;">${escapeHtml(payload.branchAddress)}</div>` : ''}
  ${payload.branchPhone ? `<div class="text-center" style="font-size: 10px;">Tel: ${escapeHtml(payload.branchPhone)}</div>` : ''}
  <div class="separator"></div>
  ${payload.displayNumber ? `<div><span class="bold">TICKET:</span> ${escapeHtml(payload.displayNumber)}</div>` : ''}
  ${payload.documentStatus === 'prebill_pending' ? '<div class="text-center bold">PRECUENTA — PENDIENTE DE PAGO</div>' : ''}
  ${payload.documentStatus === 'payment_confirmed' ? '<div class="text-center bold">PAGO CONFIRMADO</div>' : ''}
  <div><span class="bold">FECHA:</span> ${escapeHtml(timeStr)}</div>
  ${payload.tableInfo ? `<div><span class="bold">MESA:</span> ${escapeHtml(payload.tableInfo)}</div>` : ''}
  ${payload.customerName ? `<div><span class="bold">CLIENTE:</span> ${escapeHtml(payload.customerName)}</div>` : ''}
  <div class="separator"></div>
  <div class="flex-row bold">
    <span>DESCRIPCION</span>
    <span>TOTAL</span>
  </div>
  <div class="separator"></div>
  ${payload.items.map(item => `
    <div class="item-line">
      <div class="bold">${escapeHtml(item.name)}</div>
      <div class="flex-row"><span>${escapeHtml(item.quantity)} ${escapeHtml(item.unitLabel === 'unit' ? 'ud' : item.unitLabel || '')}</span><span>${escapeHtml(item.lineTotal.toFixed(2))} Bs</span></div>
    </div>
  `).join('')}
  <div class="separator"></div>
  ${payload.discountTotal > 0 ? '<div class="flex-row"><span>DESCUENTO</span><span>−' + payload.discountTotal.toFixed(2) + ' Bs</span></div>' : ''}
  ${payload.deliveryFee > 0 ? '<div class="flex-row"><span>ENVÍO</span><span>' + payload.deliveryFee.toFixed(2) + ' Bs</span></div>' : ''}
  <div class="flex-row bold" style="font-size: 14px; margin-top: 4px;">
    <span>TOTAL:</span>
    <span>${escapeHtml(payload.grandTotal.toFixed(2))} Bs</span>
  </div>
  ${payload.paymentMethod ? `<div class="flex-row" style="margin-top: 4px;"><span class="bold">PAGO:</span><span>${escapeHtml(payload.paymentMethod)}</span></div>` : ''}
  ${payload.cashReceived != null ? '<div class="flex-row"><span>RECIBIDO</span><span>' + payload.cashReceived.toFixed(2) + ' Bs</span></div>' : ''}
  ${payload.changeAmount ? '<div class="flex-row"><span>CAMBIO</span><span>' + payload.changeAmount.toFixed(2) + ' Bs</span></div>' : ''}
  ${payload.paymentDetails?.length ? payload.paymentDetails.map(d => `<div class="text-right" style="font-size: 11px;">${escapeHtml(d)}</div>`).join('') : ''}
  <div class="separator"></div>
  ${payload.customMessage ? '<div class="text-center">' + escapeHtml(payload.customMessage) + '</div>' : ''}
  <div class="text-center" style="margin-top: 6px; font-size: 11px;">${escapeHtml(payload.footerMessage || '¡Gracias por su preferencia!')}</div>
  ${payload.showManagedBy !== false ? '<div class="text-center" style="margin-top: 4px; font-size: 9px; color: #555;">Gestionado con PACHAX</div>' : ''}
</body>
</html>`
}

export function buildGenericPrintHtml(title: string, text: string, paperWidth: '58mm' | '80mm' = '80mm'): string {
  const contentWidth = paperWidth === '58mm' ? '48mm' : '72mm'
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(title)}</title>
  <style>
    @page { size: ${paperWidth} auto; margin: 3mm; }
    @media print { body { width: 100%; margin: 0; } }
    body {
      width: ${contentWidth};
      margin: 0 auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
      font-size: 12px;
      line-height: 1.35;
      color: #000;
      white-space: pre-wrap;
      padding: 2mm 0;
    }
  </style>
</head>
<body>${escapeHtml(text)}</body>
</html>`
}

export function buildBusinessReportHtml(payload: PrintJobPayload): string {
  const escape = escapeHtml
  const report = payload.report
  if (!report) return buildGenericPrintHtml(payload.restaurantName || 'Reporte', 'El reporte no contiene filas para imprimir.')
  const table = `<table><thead><tr>${report.headers.map(cell => `<th>${escape(cell)}</th>`).join('')}</tr></thead><tbody>${report.rows.map(row => `<tr>${row.map(cell => `<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${escape(report.title)}</title><style>
    @page{size:auto;margin:12mm}body{font:12px Arial,sans-serif;color:#111;margin:0}header{display:flex;gap:16px;align-items:center;border-bottom:2px solid #334155;padding-bottom:10px;margin-bottom:14px}header img{max-width:90px;max-height:48px;object-fit:contain}h1{font-size:18px;margin:0 0 5px}p{margin:0;color:#475569;font-size:10px}table{border-collapse:collapse;width:100%;font-size:9px}th,td{border:1px solid #cbd5e1;padding:5px;text-align:left;vertical-align:top}th{background:#e2e8f0;font-weight:bold}tr{break-inside:avoid}@media print{thead{display:table-header-group}}
  </style></head><body><header>${payload.logoUrl ? `<img src="${escape(payload.logoUrl)}" alt="Logo de la empresa">` : ''}<div><h1>${escape(payload.restaurantName)}</h1><p>${escape(payload.branchName)} · ${escape(report.title)}</p>${(payload.headerDetails || []).map(line => `<p>${escape(line)}</p>`).join('')}<p>${escape(report.description)}</p></div></header>${table}</body></html>`
}

export class BrowserDialogPrinterAdapter implements PrinterAdapter {
  connectionType: PrinterConnectionType = 'browser_dialog'

  async isAvailable(): Promise<boolean> {
    return true
  }

  async connect(_printer: PrinterProfile): Promise<void> {}

  async disconnect(): Promise<void> {}

  formatContent(
    jobOrPayload: { payload?: PrintJobPayload; targetType?: any } | PrintJobPayload,
    targetType: string = 'bar_ticket',
    paperWidth: '58mm' | '80mm' = '80mm'
  ): string {
    const payload = 'items' in jobOrPayload ? jobOrPayload : jobOrPayload.payload
    const target = 'targetType' in jobOrPayload && jobOrPayload.targetType ? jobOrPayload.targetType : targetType
    if (!payload) return ''
    if (target === 'kitchen_ticket' || target === 'bar_ticket') {
      return buildKitchenTicketHtml(payload, paperWidth, target === 'bar_ticket' ? 'BARRA' : 'COCINA')
    }
    return buildReceiptHtml(payload, paperWidth)
  }

  async sendBytes(payload: PrintTransportPayload): Promise<PrintResult> {
    const { printer, jobPayload, targetType, bytes } = payload
    const paperWidth = printer.paperWidth || '80mm'

    let html = ''
    if (jobPayload) {
      if (targetType === 'kitchen_ticket' || targetType === 'bar_ticket') {
        html = buildKitchenTicketHtml(jobPayload, paperWidth, targetType === 'bar_ticket' ? 'BARRA' : 'COCINA')
      } else if (targetType === 'receipt') {
        html = buildReceiptHtml(jobPayload, paperWidth)
      } else if (targetType === 'cash_report') {
        html = buildBusinessReportHtml(jobPayload)
      } else if (targetType === 'test') {
        const testText = [
          '*** TICKET DE PRUEBA ***',
          '================================',
          `IMPRESORA: ${printer.name}`,
          `USO: ${printer.role.toUpperCase()}`,
          `CONEXION: USB / IMPRESORA PC`,
          `PAPEL: ${paperWidth}`,
          `FECHA: ${new Date().toLocaleString('es-BO')}`,
          '================================',
          'Configuración verificada con éxito.',
          'PACHAX Platform',
        ].join('\n')
        html = buildGenericPrintHtml('Prueba de Impresión', testText, paperWidth)
      } else {
        html = buildReceiptHtml(jobPayload, paperWidth)
      }
    } else {
      // Decodificar bytes simples como texto plano
      const decoded = new TextDecoder('utf-8', { fatal: false }).decode(bytes)
      const cleanText = decoded.replace(/[\x00-\x1f\x7f-\x9f]/g, (ch) => (ch === '\n' || ch === '\r' || ch === '\t' ? ch : ''))
      html = buildGenericPrintHtml('Impresión', cleanText, paperWidth)
    }

    try {
      const ok = await printHtmlViaBrowser(html)
      if (!ok) {
        return {
          success: false,
          errorMessage: 'No se pudo abrir el diálogo de impresión del navegador.',
          errorClassification: 'safeToRetry',
        }
      }
      return {
        success: true,
        bytesWritten: bytes.length,
        hardwareConfirmed: false,
      }
    } catch (err: unknown) {
      return {
        success: false,
        errorMessage: err instanceof Error ? err.message : 'Error al imprimir',
        errorClassification: 'safeToRetry',
      }
    }
  }
}
