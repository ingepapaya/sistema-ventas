import React from 'react';
import { MapPin, Download } from 'lucide-react';

export default function ModalDetalleFactura({ factura, onCerrar, onGenerarPDF }) {
  if (!factura) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-auto">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl flex justify-between items-center sticky top-0 z-10">
          <div>
            <h2 className="text-3xl font-bold">Factura #{factura.id}</h2>
            <p className="text-blue-100">Detalle Completo de Ganancias</p>
          </div>
          <button 
            onClick={onCerrar}
            className="text-white hover:bg-white hover:text-blue-600 rounded-full w-10 h-10 flex items-center justify-center text-2xl transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Fecha</p>
              <p className="text-lg font-semibold">
                {new Date(factura.fecha).toLocaleDateString('es-ES', {
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric'
                })}
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Ruta de Venta</p>
              <p className="text-lg font-semibold flex items-center">
                <MapPin size={20} className="mr-2"/>
                {factura.ruta}
              </p>
            </div>
          </div>

          <h3 className="text-xl font-bold mb-4">Detalle de Productos</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Producto</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">Cant.</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Precio</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Subtotal</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Comisión</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Costo</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold bg-green-100">Neto</th>
                </tr>
              </thead>
              <tbody>
                {factura.items.map((item, i) => (
                  <tr key={i} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{item.producto}</td>
                    <td className="px-4 py-3 text-center font-semibold">{item.cantidad}</td>
                    <td className="px-4 py-3 text-right">Q{item.precio_unitario.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-blue-600 font-semibold">
                      Q{item.subtotal.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right text-orange-600">
                      -Q{item.comision.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right text-red-600">
                      -Q{item.costo.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right text-green-600 font-bold bg-green-50">
                      Q{item.neto.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex justify-between bg-blue-100 p-4 rounded-lg">
              <span className="font-semibold text-lg">Total Ventas Brutas:</span>
              <span className="text-2xl font-bold text-blue-600">
                Q{factura.totalVentas.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between bg-orange-100 p-4 rounded-lg">
              <span className="font-semibold text-lg">(-) Comisiones Vendedores:</span>
              <span className="text-2xl font-bold text-orange-600">
                Q{factura.totalComisiones.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between bg-red-100 p-4 rounded-lg">
              <span className="font-semibold text-lg">(-) Costos de Producción:</span>
              <span className="text-2xl font-bold text-red-600">
                Q{factura.totalCostos.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between bg-green-200 p-6 rounded-lg border-2 border-green-600">
              <span className="font-bold text-xl">GANANCIA NETA PARA CEO:</span>
              <span className="text-3xl font-bold text-green-700">
                Q{factura.totalNeto.toFixed(2)}
              </span>
            </div>
          </div>

          <button 
            onClick={() => onGenerarPDF(factura)}
            className="w-full mt-6 py-4 bg-green-600 text-white rounded-xl font-bold text-lg flex items-center justify-center space-x-2 hover:bg-green-700 transition-colors"
          >
            <Download size={24}/>
            <span>Descargar PDF Completo</span>
          </button>
        </div>
      </div>
    </div>
  );
}