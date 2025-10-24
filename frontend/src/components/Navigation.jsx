import React from 'react';
import { FileText, Plus, TrendingUp } from 'lucide-react';

export default function Navigation({ vistaActual, cambiarVista }) {
  const menuItems = [
    { id: 'facturas', label: 'Facturas Internas', icon: FileText },
    { id: 'nueva', label: 'Nueva Factura', icon: Plus },
    { id: 'reunion', label: 'Reporte Reunión', icon: TrendingUp }
  ];

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex space-x-2">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => cambiarVista(item.id)}
              className={`flex items-center space-x-3 px-6 py-4 border-b-4 transition-all ${
                vistaActual === item.id 
                  ? 'border-blue-600 bg-blue-50' 
                  : 'border-transparent hover:bg-gray-50'
              }`}
            >
              <item.icon size={22} className={vistaActual === item.id ? 'text-blue-600' : 'text-gray-600'} />
              <span className={`font-semibold ${vistaActual === item.id ? 'text-blue-600' : 'text-gray-700'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}