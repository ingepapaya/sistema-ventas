const { Producto, Factura, DetalleFactura } = require('../models');

async function crearFactura(fecha, ruta_id, items) {
  const productosConPrecios = await Promise.all(
    items.map(async item => {
      const producto = await Producto.findByPk(item.producto_id);
      if (!producto) {
        throw new Error(`Producto con ID ${item.producto_id} no encontrado`);
      }
      return {
        producto_id: producto.id,
        cantidad: item.cantidad,
        precio_venta: parseFloat(producto.precio_venta),
        costo_fabricacion: parseFloat(producto.costo_fabricacion),
        comision_vendedor: parseFloat(producto.comision_vendedor)
      };
    })
  );

  let totalBruto = 0;
  let totalComisiones = 0;
  let totalCostos = 0;

  const detalles = productosConPrecios.map(item => {
    const subtotal = item.precio_venta * item.cantidad;
    const comision = subtotal * (item.comision_vendedor / 100);
    const costo_total = item.costo_fabricacion * item.cantidad;

    totalBruto += subtotal;
    totalComisiones += comision;
    totalCostos += costo_total;

    return {
      producto_id: item.producto_id,
      cantidad: item.cantidad,
      precio_unitario: item.precio_venta,
      costo_unitario: item.costo_fabricacion,
      subtotal: subtotal,
      comision: comision,
      costo_total: costo_total
    };
  });

  const totalNeto = totalBruto - totalComisiones - totalCostos;

  const factura = await Factura.create({
    fecha,
    ruta_id,
    subtotal: totalBruto,
    total_comisiones: totalComisiones,
    total_costos: totalCostos,
    total_neto: totalNeto
  });

  const detallesConFacturaId = detalles.map(detalle => ({
    ...detalle,
    factura_id: factura.id
  }));

  await DetalleFactura.bulkCreate(detallesConFacturaId);

  return {
    factura_id: factura.id,
    fecha: factura.fecha,
    ruta_id: factura.ruta_id,
    totalBruto: parseFloat(factura.subtotal),
    totalComisiones: parseFloat(factura.total_comisiones),
    totalCostos: parseFloat(factura.total_costos),
    totalNeto: parseFloat(factura.total_neto),
    detalles: detalles
  };
}

module.exports = {
  crearFactura
};