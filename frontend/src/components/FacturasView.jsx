import React from 'react';
import { Package, MapPin, Eye, Download } from 'lucide-react';

export default function FacturasView({ facturas, onVerDetalle, onGenerarPDF, onCrearNueva }) {
  if (facturas.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <h2 className="text-3xl font-bold mb-6">Facturas Internas</h2>
        <div className="text-center py-12">
          <Package className="mx-auto text-gray-400 mb-4" size={64} />
          <p className="text-xl text-gray-500">No hay facturas registradas</p>
          <button 
            onClick={onCrearNueva}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Crear primera factura
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-3xl font-bold mb-6">Facturas Internas</h2>
      <div className="space-y-4">
        {facturas.map(factura => (
          <div 
            key={factura.id} 
            className="border rounded-xl p-6 bg-gradient-to-r from-white to-blue-50 hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between mb-4">
              <div className="flex space-x-4">
                <div className="bg-blue-600 text-white font-bold text-xl px-4 py-2 rounded-lg">
                  #{factura.id}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Fecha</p>
                  <p className="font-semibold">{new Date(factura.fecha).toLocaleDateString('es-ES')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Ruta</p>
                  <p className="font-semibold flex items-center">
                    <MapPin size={16} className="mr-1"/>
                    {factura.ruta}
                  </p>
                </div>
              </div>
              <div className="flex space-x-3">
                <button 
                  onClick={() => onVerDetalle(factura)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center space-x-2 hover:bg-indigo-700"
                >
                  <Eye size={18}/>
                  <span>Ver</span>
                </button>
                <button 
                  onClick={() => onGenerarPDF(factura)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg flex items-center space-x-2 hover:bg-green-700"
                >
                  <Download size={18}/>
                  <span>PDF</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 bg-white rounded-lg p-4">
              <div>
                <p className="text-xs text-gray-500">Ventas</p>
                <p className="text-xl font-bold text-blue-600">Q{factura.totalVentas.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Comisiones</p>
                <p className="text-xl font-bold text-orange-600">-Q{factura.totalComisiones.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Costos</p>
                <p className="text-xl font-bold text-red-600">-Q{factura.totalCostos.toFixed(2)}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-2">
                <p className="text-xs text-gray-500">Neto CEO</p>
                <p className="text-2xl font-bold text-green-600">Q{factura.totalNeto.toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}