export function generarPDF(factura) {
  const contenidoPDF = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Factura Interna #${factura.id}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: Arial, sans-serif; 
      padding: 40px;
      max-width: 1000px;
      margin: 0 auto;
      background: #fff;
    }
    .header {
      text-align: center;
      border-bottom: 4px solid #2563eb;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .header h1 {
      color: #2563eb;
      font-size: 32px;
      margin-bottom: 10px;
    }
    .header p {
      color: #6b7280;
      font-size: 14px;
    }
    .info {
      margin: 30px 0;
      background: #f9fafb;
      padding: 20px;
      border-radius: 10px;
      border-left: 4px solid #3b82f6;
    }
    .info-row {
      display: flex;
      justify-content: space-between;
      margin: 10px 0;
      font-size: 14px;
    }
    .info-row strong {
      color: #374151;
    }
    .info-row span {
      color: #1f2937;
      font-weight: 600;
    }
    h3 {
      color: #1f2937;
      border-bottom: 2px solid #e5e7eb;
      padding-bottom: 10px;
      margin: 30px 0 20px 0;
      font-size: 20px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    th, td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #e5e7eb;
    }
    th {
      background: #f3f4f6;
      font-weight: bold;
      color: #374151;
      font-size: 13px;
      text-transform: uppercase;
    }
    td {
      color: #1f2937;
      font-size: 14px;
    }
    .numero {
      text-align: right;
    }
    .totales {
      margin-top: 40px;
      background: #f9fafb;
      padding: 25px;
      border-radius: 10px;
    }
    .total-row {
      display: flex;
      justify-content: space-between;
      padding: 12px 15px;
      margin: 8px 0;
      border-radius: 6px;
      font-size: 15px;
    }
    .total-row.subtotal {
      background: #dbeafe;
      font-weight: bold;
      color: #1e40af;
    }
    .total-row.comision {
      background: #fef3c7;
      color: #92400e;
    }
    .total-row.costo {
      background: #fee2e2;
      color: #991b1b;
    }
    .total-row.neto {
      background: #d1fae5;
      font-weight: bold;
      font-size: 18px;
      border: 3px solid #10b981;
      color: #065f46;
      margin-top: 15px;
    }
    .footer {
      margin-top: 50px;
      text-align: center;
      color: #6b7280;
      font-size: 12px;
      border-top: 1px solid #e5e7eb;
      padding-top: 20px;
    }
    .footer p {
      margin: 5px 0;
    }
    @media print {
      body { padding: 20px; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>FACTURA INTERNA CEO</h1>
    <p>Reporte Detallado de Ganancias Netas</p>
  </div>
  
  <div class="info">
    <div class="info-row">
      <strong>Factura #:</strong> 
      <span>${factura.id}</span>
    </div>
    <div class="info-row">
      <strong>Fecha:</strong> 
      <span>${new Date(factura.fecha).toLocaleDateString('es-ES', {
        year: 'numeric', 
        month: 'long', 
        day: 'numeric'
      })}</span>
    </div>
    <div class="info-row">
      <strong>Ruta de Venta:</strong> 
      <span>${factura.ruta}</span>
    </div>
  </div>

  <h3>Detalle de Productos Vendidos</h3>
  <table>
    <thead>
      <tr>
        <th>Producto</th>
        <th class="numero">Cant.</th>
        <th class="numero">Precio Unit.</th>
        <th class="numero">Subtotal Venta</th>
        <th class="numero">Comisión</th>
        <th class="numero">Costo Prod.</th>
        <th class="numero">Neto</th>
      </tr>
    </thead>
    <tbody>
      ${factura.items.map(item => `
        <tr>
          <td>${item.producto}</td>
          <td class="numero">${item.cantidad}</td>
          <td class="numero">Q${item.precio_unitario.toFixed(2)}</td>
          <td class="numero" style="color: #2563eb; font-weight: 600;">
            Q${item.subtotal.toFixed(2)}
          </td>
          <td class="numero" style="color: #d97706;">
            -Q${item.comision.toFixed(2)}
          </td>
          <td class="numero" style="color: #dc2626;">
            -Q${item.costo.toFixed(2)}
          </td>
          <td class="numero" style="color: #059669; font-weight: bold;">
            Q${item.neto.toFixed(2)}
          </td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <div class="totales">
    <div class="total-row subtotal">
      <span>TOTAL VENTAS BRUTAS:</span>
      <span>Q${factura.totalVentas.toFixed(2)}</span>
    </div>
    <div class="total-row comision">
      <span>(-) TOTAL COMISIONES VENDEDORES:</span>
      <span>Q${factura.totalComisiones.toFixed(2)}</span>
    </div>
    <div class="total-row costo">
      <span>(-) TOTAL COSTOS DE PRODUCCIÓN:</span>
      <span>Q${factura.totalCostos.toFixed(2)}</span>
    </div>
    <div class="total-row neto">
      <span>GANANCIA NETA PARA CEO:</span>
      <span>Q${factura.totalNeto.toFixed(2)}</span>
    </div>
  </div>

  <div class="footer">
    <p><strong>Documento generado el ${new Date().toLocaleString('es-ES')}</strong></p>
    <p>Este es un documento interno para control de ganancias netas del CEO</p>
    <p>Sistema de Gestión de Ventas - Panel Ejecutivo</p>
  </div>
</body>
</html>`;

  const ventana = window.open('', '_blank');
  ventana.document.write(contenidoPDF);
  ventana.document.close();
  setTimeout(() => {
    ventana.print();
  }, 250);
}