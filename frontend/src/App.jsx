import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import FacturasView from './components/FacturasView';
import NuevaFacturaView from './components/NuevaFacturaView';
import ReporteView from './components/ReporteView';
import ModalDetalleFactura from './components/ModalDetalleFactura';
import { productosAPI, rutasAPI, facturasAPI, reportesAPI } from './services/api';
import { generarPDF } from './utils/pdfGenerator';

function App() {
  const [vista, setVista] = useState('facturas');
  const [productos, setProductos] = useState([]);
  const [rutas, setRutas] = useState([]);
  const [reporteRutas, setReporteRutas] = useState([]);
  const [facturas, setFacturas] = useState([]);
  const [facturaSeleccionada, setFacturaSeleccionada] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const [nuevaFactura, setNuevaFactura] = useState({
    fecha: new Date().toISOString().split('T')[0],
    ruta_id: '',
    items: []
  });

  const [fechasReporte] = useState({
    inicio: new Date(new Date().setDate(1)).toISOString().split('T')[0],
    fin: new Date().toISOString().split('T')[0]
  });

  const [nuevoItem, setNuevoItem] = useState({ producto_id: '', cantidad: 1 });

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    setLoading(true);
    try {
      const [prodRes, rutasRes, factsRes] = await Promise.all([
        productosAPI.getAll(),
        rutasAPI.getAll(),
        facturasAPI.getAll()
      ]);
      
      setProductos(prodRes.data);
      setRutas(rutasRes.data);
      setFacturas(factsRes.data);
      
      await cargarReporte();
    } catch (error) {
      console.error('Error cargando datos:', error);
      alert('Error al cargar datos del servidor. Verifica que el backend esté corriendo.');
    } finally {
      setLoading(false);
    }
  };

  const cargarReporte = async () => {
    try {
      const response = await reportesAPI.getRutas(fechasReporte.inicio, fechasReporte.fin);
      setReporteRutas(response.data.rutas);
    } catch (error) {
      console.error('Error cargando reporte:', error);
    }
  };

  const agregarItem = () => {
    if (nuevoItem.producto_id && nuevoItem.cantidad > 0) {
      setNuevaFactura({
        ...nuevaFactura,
        items: [...nuevaFactura.items, { ...nuevoItem }]
      });
      setNuevoItem({ producto_id: '', cantidad: 1 });
    }
  };

  const eliminarItem = (index) => {
    const items = nuevaFactura.items.filter((_, i) => i !== index);
    setNuevaFactura({ ...nuevaFactura, items });
  };

  const calcularDetalleFactura = () => {
    const detalles = nuevaFactura.items.map(item => {
      const producto = productos.find(p => p.id === parseInt(item.producto_id));
      if (producto) {
        const subtotal = producto.precio_venta * item.cantidad;
        const comision = subtotal * (producto.comision_vendedor / 100);
        const costo = producto.costo_fabricacion * item.cantidad;
        const neto = subtotal - comision - costo;
        return { 
          producto: producto.nombre, 
          cantidad: item.cantidad, 
          precio_unitario: producto.precio_venta, 
          subtotal, 
          comision, 
          costo, 
          neto 
        };
      }
      return null;
    }).filter(Boolean);

    const totalVentas = detalles.reduce((sum, d) => sum + d.subtotal, 0);
    const totalComisiones = detalles.reduce((sum, d) => sum + d.comision, 0);
    const totalCostos = detalles.reduce((sum, d) => sum + d.costo, 0);
    const totalNeto = totalVentas - totalComisiones - totalCostos;

    return { detalles, totalVentas, totalComisiones, totalCostos, totalNeto };
  };

  const crearFactura = async () => {
    if (nuevaFactura.items.length === 0) {
      alert('⚠️ Agrega al menos un producto');
      return;
    }
    if (!nuevaFactura.ruta_id) {
      alert('⚠️ Selecciona una ruta');
      return;
    }

    setLoading(true);
    try {
      await facturasAPI.create({
        fecha: nuevaFactura.fecha,
        ruta_id: parseInt(nuevaFactura.ruta_id),
        items: nuevaFactura.items.map(item => ({
          producto_id: parseInt(item.producto_id),
          cantidad: parseInt(item.cantidad)
        }))
      });

      alert('✅ Factura creada exitosamente');
      setNuevaFactura({
        fecha: new Date().toISOString().split('T')[0],
        ruta_id: '',
        items: []
      });
      
      await cargarDatos();
      setVista('facturas');
    } catch (error) {
      console.error('Error creando factura:', error);
      alert('❌ Error al crear factura: ' + (error.response?.data?.mensaje || error.message));
    } finally {
      setLoading(false);
    }
  };

  if (loading && productos.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Cargando sistema...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <Navigation vistaActual={vista} cambiarVista={setVista} />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {vista === 'facturas' && (
          <FacturasView 
            facturas={facturas}
            onVerDetalle={setFacturaSeleccionada}
            onGenerarPDF={generarPDF}
            onCrearNueva={() => setVista('nueva')}
          />
        )}

        {vista === 'nueva' && (
          <NuevaFacturaView
            productos={productos}
            rutas={rutas}
            nuevaFactura={nuevaFactura}
            setNuevaFactura={setNuevaFactura}
            nuevoItem={nuevoItem}
            setNuevoItem={setNuevoItem}
            onAgregarItem={agregarItem}
            onEliminarItem={eliminarItem}
            calcularDetalle={calcularDetalleFactura}
            onCrearFactura={crearFactura}
            loading={loading}
          />
        )}

        {vista === 'reunion' && (
          <ReporteView
            reporteRutas={reporteRutas}
            loading={loading}
            onActualizar={cargarReporte}
          />
        )}
      </main>

      <ModalDetalleFactura
        factura={facturaSeleccionada}
        onCerrar={() => setFacturaSeleccionada(null)}
        onGenerarPDF={generarPDF}
      />
    </div>
  );
}

export default App;