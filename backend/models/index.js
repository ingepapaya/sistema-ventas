const sequelize = require('../config/database');
const Producto = require('./Producto');
const Ruta = require('./Ruta');
const Factura = require('./Factura');
const DetalleFactura = require('./DetalleFactura');
const GastoRuta = require('./GastoRuta');

// Relaciones
Factura.belongsTo(Ruta, { foreignKey: 'ruta_id', as: 'ruta' });
Ruta.hasMany(Factura, { foreignKey: 'ruta_id', as: 'facturas' });

Factura.hasMany(DetalleFactura, { foreignKey: 'factura_id', as: 'detalles' });
DetalleFactura.belongsTo(Factura, { foreignKey: 'factura_id', as: 'factura' });

DetalleFactura.belongsTo(Producto, { foreignKey: 'producto_id', as: 'producto' });
Producto.hasMany(DetalleFactura, { foreignKey: 'producto_id', as: 'detalles' });

GastoRuta.belongsTo(Ruta, { foreignKey: 'ruta_id', as: 'ruta' });
Ruta.hasMany(GastoRuta, { foreignKey: 'ruta_id', as: 'gastos' });

module.exports = {
  sequelize,
  Producto,
  Ruta,
  Factura,
  DetalleFactura,
  GastoRuta
};