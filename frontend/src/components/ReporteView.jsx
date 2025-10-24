import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, MapPin } from 'lucide-react';

export default function ReporteView({ reporteRutas, loading, onActualizar }) {
  
  const rutaMasVentas = reporteRutas[0];
  const rutaMasGastos = reporteRutas.reduce((max, r) => r.gastos > max.gastos ? r : max, reporteRutas[0] || {});

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold">Reporte para Reuniones</h2>
            <p className="text-gray-600">Análisis de rutas: cuál vende más y cuál gasta más</p>
          </div>
          <button 
            onClick={onActualizar}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Cargando...' : 'Actualizar'}
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Ventas por Ruta</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={reporteRutas}>
                <CartesianGrid strokeDasharray="3 3"/>
                <XAxis dataKey="ruta" angle={-45} textAnchor="end" height={80}/>
                <YAxis/>
                <Tooltip formatter={(value) => `Q${value.toLocaleString()}`}/>
                <Legend/>
                <Bar dataKey="ventas" fill="#3b82f6" name="Ventas"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-rose-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Gastos por Ruta</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={reporteRutas}>
                <CartesianGrid strokeDasharray="3 3"/>
                <XAxis dataKey="ruta" angle={-45} textAnchor="end" height={80}/>
                <YAxis/>
                <Tooltip formatter={(value) => `Q${value.toLocaleString()}`}/>
                <Legend/>
                <Bar dataKey="gastos" fill="#ef4444" name="Gastos"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Ranking de Rutas</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-bold">Posición</th>
                  <th className="px-6 py-3 text-left text-sm font-bold">Ruta</th>
                  <th className="px-6 py-3 text-right text-sm font-bold">Ventas</th>
                  <th className="px-6 py-3 text-right text-sm font-bold">Gastos</th>
                  <th className="px-6 py-3 text-right text-sm font-bold">Neto</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {reporteRutas.map((r, i) => (
                  <tr key={r.ruta_id} className="border-t hover:bg-blue-50">
                    <td className="px-6 py-4">
                      <span className={`font-bold text-2xl ${
                        i === 0 ? 'text-yellow-500' : 
                        i === 1 ? 'text-gray-400' : 
                        i === 2 ? 'text-orange-600' : 'text-gray-600'
                      }`}>
                        #{i + 1}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <MapPin size={18} className="text-gray-400"/>
                        <span className="font-semibold text-gray-900">{r.ruta}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-blue-600 font-bold">Q{r.ventas.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-red-600 font-bold">Q{r.gastos.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-green-600 font-bold text-lg">Q{r.neto.toLocaleString()}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-100 border-t-2">
                <tr>
                  <td colSpan="2" className="px-6 py-4 font-bold text-lg">TOTALES</td>
                  <td className="px-6 py-4 text-right font-bold text-blue-600 text-lg">
                    Q{reporteRutas.reduce((s, r) => s + r.ventas, 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-red-600 text-lg">
                    Q{reporteRutas.reduce((s, r) => s + r.gastos, 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-green-600 text-xl">
                    Q{reporteRutas.reduce((s, r) => s + r.neto, 0).toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {reporteRutas.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-6 mt-6">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">🏆 Ruta que MÁS Vende</h3>
                  <TrendingUp size={32}/>
                </div>
                <p className="text-4xl font-bold mb-1">{rutaMasVentas?.ruta}</p>
                <p className="text-2xl font-semibold">Q{rutaMasVentas?.ventas.toLocaleString()}</p>
                <p className="text-sm mt-2 opacity-90">Esta ruta lidera en ventas totales</p>
              </div>

              <div className="bg-gradient-to-br from-red-500 to-rose-600 text-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">⚠️ Ruta que MÁS Gasta</h3>
                  <TrendingDown size={32}/>
                </div>
                <p className="text-4xl font-bold mb-1">{rutaMasGastos?.ruta}</p>
                <p className="text-2xl font-semibold">Q{rutaMasGastos?.gastos.toLocaleString()}</p>
                <p className="text-sm mt-2 opacity-90">Mayor costo operativo - revisar eficiencia</p>
              </div>
            </div>

            <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-3 text-yellow-800 flex items-center">
                <span className="text-2xl mr-2">💡</span>
                Recomendaciones para la Reunión:
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="font-bold mr-2">•</span>
                  <span><strong>{rutaMasVentas?.ruta}</strong> es la ruta más rentable - considerar replicar estrategias exitosas</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold mr-2">•</span>
                  <span>Analizar por qué <strong>{rutaMasGastos?.ruta}</strong> tiene gastos elevados y buscar optimizaciones</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold mr-2">•</span>
                  <span>Las rutas con menor desempeño pueden necesitar capacitación o ajustes de inventario</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold mr-2">•</span>
                  <span>Evaluar la relación gastos/ventas para optimizar márgenes de ganancia en cada ruta</span>
                </li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}