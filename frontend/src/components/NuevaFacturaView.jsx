import React from 'react';
import { Plus } from 'lucide-react';

export default function NuevaFacturaView({ 
  productos, 
  rutas, 
  nuevaFactura, 
  setNuevaFactura,
  nuevoItem,
  setNuevoItem,
  onAgregarItem,
  onEliminarItem,
  calcularDetalle,
  onCrearFactura,
  loading
}) {
  
  const detalle = calcularDetalle();

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-3xl font-bold mb-6">Registrar Nueva Factura</h2>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-2">Fecha</label>
          <input 
            type="date" 
            value={nuevaFactura.fecha} 
            onChange={(e) => setNuevaFactura({...nuevaFactura, fecha: e.target.value})} 
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Ruta</label>
          <select 
            value={nuevaFactura.ruta_id} 
            onChange={(e) => setNuevaFactura({...nuevaFactura, ruta_id: e.target.value})} 
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Seleccionar ruta</option>
            {rutas.map(r => <option key={r.id} value={r.id}>{r.nombre}</option>)}
          </select>
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="font-semibold mb-4 text-lg">Agregar Productos</h3>
        <div className="flex gap-4 mb-4">
          <select 
            value={nuevoItem.producto_id} 
            onChange={(e) => setNuevoItem({...nuevoItem, producto_id: e.target.value})} 
            className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Seleccionar producto</option>
            {productos.map(p => (
              <option key={p.id} value={p.id}>
                {p.nombre} - Q{parseFloat(p.precio_venta).toFixed(2)} (Comisión: {parseFloat(p.comision_vendedor)}%)
              </option>
            ))}
          </select>
          <input 
            type="number" 
            min="1" 
            value={nuevoItem.cantidad} 
            onChange={(e) => setNuevoItem({...nuevoItem, cantidad: parseInt(e.target.value) || 1})} 
            placeholder="Cantidad"
            className="w-32 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <button 
            onClick={onAgregarItem} 
            disabled={!nuevoItem.producto_id}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 flex items-center space-x-2"
          >
            <Plus size={18}/>
            <span>Agregar</span>
          </button>
        </div>

        {nuevaFactura.items.length > 0 && (
          <div className="border rounded-lg overflow-hidden mb-4">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium">Producto</th>
                  <th className="px-4 py-2 text-center text-sm font-medium">Cantidad</th>
                  <th className="px-4 py-2 text-right text-sm font-medium">Precio</th>
                  <th className="px-4 py-2 text-right text-sm font-medium">Subtotal</th>
                  <th className="px-4 py-2"></th>
                </tr>
              </thead>
              <tbody>
                {nuevaFactura.items.map((item, i) => {
                  const prod = productos.find(p => p.id === parseInt(item.producto_id));
                  return (
                    <tr key={i} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-3">{prod?.nombre}</td>
                      <td className="px-4 py-3 text-center font-semibold">{item.cantidad}</td>
                      <td className="px-4 py-3 text-right">Q{parseFloat(prod?.precio_venta).toFixed(2)}</td>
                      <td className="px-4 py-3 text-right font-semibold text-blue-600">
                        Q{(parseFloat(prod?.precio_venta) * item.cantidad).toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button 
                          onClick={() => onEliminarItem(i)} 
                          className="text-red-600 hover:text-red-800 font-medium"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {nuevaFactura.items.length > 0 && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6 border-l-4 border-green-600">
          <h4 className="font-semibold mb-3 text-lg">Resumen de Factura</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-700">Total Ventas:</span>
              <span className="font-semibold text-blue-600">Q{detalle.totalVentas.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">(-) Comisiones:</span>
              <span className="font-semibold text-orange-600">Q{detalle.totalComisiones.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">(-) Costos:</span>
              <span className="font-semibold text-red-600">Q{detalle.totalCostos.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-3 border-t-2 border-green-600">
              <span className="font-bold text-lg">Neto CEO:</span>
              <span className="text-2xl font-bold text-green-600">Q{detalle.totalNeto.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={onCrearFactura} 
        disabled={nuevaFactura.items.length === 0 || loading}
        className="w-full py-4 bg-green-600 text-white rounded-lg font-bold text-lg hover:bg-green-700 disabled:bg-gray-300 flex items-center justify-center space-x-2"
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Creando...</span>
          </>
        ) : (
          <>
            <Plus size={24}/>
            <span>Crear Factura</span>
          </>
        )}
      </button>
    </div>
  );
}