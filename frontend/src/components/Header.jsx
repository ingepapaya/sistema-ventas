import React from 'react';
import { DollarSign } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-lg border-b-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center space-x-4">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-xl">
            <DollarSign className="text-white" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Panel CEO</h1>
            <p className="text-sm text-gray-600">Control de Ganancias Netas y Análisis de Rutas</p>
          </div>
        </div>
      </div>
    </header>
  );
}