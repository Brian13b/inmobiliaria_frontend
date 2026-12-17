import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/Home';
import { ConsultaProvider } from './context/ConsultaProvider';

import { ProtectedRoute } from './components/ProtectedRoute';
import { Toaster } from 'react-hot-toast';
import { Analytics } from '@vercel/analytics/react';

// Carga diferida: cada página se descarga solo cuando se visita (el admin no pesa en la home).
const VentasPage = lazy(() => import('./pages/Ventas').then(m => ({ default: m.VentasPage })));
const AlquileresPage = lazy(() => import('./pages/Alquileres').then(m => ({ default: m.AlquileresPage })));
const ContactoPage = lazy(() => import('./pages/Contacto').then(m => ({ default: m.ContactoPage })));
const PropiedadDetalle = lazy(() => import('./pages/PropiedadDetalle').then(m => ({ default: m.PropiedadDetalle })));
const Tasacion = lazy(() => import('./pages/Tasacion').then(m => ({ default: m.Tasacion })));
const NotFoundPage = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFoundPage })));
const LoginPage = lazy(() => import('./pages/admin/Login').then(m => ({ default: m.LoginPage })));
const DashboardPage = lazy(() => import('./pages/admin/Dashboard').then(m => ({ default: m.DashboardPage })));
const AdminPropiedades = lazy(() => import('./pages/admin/AdminPropiedades').then(m => ({ default: m.AdminPropiedades })));
const AdminFormulario = lazy(() => import('./pages/admin/AdminFormulario').then(m => ({ default: m.AdminFormulario })));
const AdminMensajes = lazy(() => import('./pages/admin/AdminMensajes').then(m => ({ default: m.AdminMensajes })));
const AdminConfig = lazy(() => import('./pages/admin/AdminConfig').then(m => ({ default: m.AdminConfig })));

const Cargando = () => (
    <div role="status" aria-live="polite" className="min-h-screen flex items-center justify-center bg-white">
        <span className="font-body text-xs uppercase tracking-[0.3em] text-brand-muted animate-pulse">Cargando...</span>
    </div>
);

// Al cambiar de página se vuelve arriba (React Router mantiene la posición de scroll anterior)
const ScrollAlInicio = () => {
    const { pathname } = useLocation();
    useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
    return null;
};

const Layout = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation();
    const esAdmin = location.pathname.startsWith('/admin') || location.pathname === '/login';

    return (
        <>
            <ScrollAlInicio />
            {!esAdmin && <Navbar />}
            {!esAdmin && <WhatsAppButton />}
            {children}
            {!esAdmin && <Footer />}
            {/* Espacio para que la barra inferior del celular no tape el final de la página */}
            {!esAdmin && <div className="h-16 md:hidden" aria-hidden="true" />}
        </>
    );
};

function App() {
  return (
    <main>
      <Toaster 
        position="top-right"
        toastOptions={{
          className: 'font-body',
          style: {
            background: '#0F1516',
            color: '#fff',
          },
        }}
      />
      <BrowserRouter>
        <ConsultaProvider>
        <Layout>
          <Suspense fallback={<Cargando />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ventas" element={<VentasPage />} />
            <Route path="/alquileres" element={<AlquileresPage />} />
            <Route path="/tasaciones" element={<Tasacion />} />
            <Route path="/contacto" element={<ContactoPage />} />
            <Route path="/propiedades/:slug" element={<PropiedadDetalle />} />

            <Route path="/login" element={<LoginPage />} />
            
            <Route path="/admin/dashboard" element={
              <ProtectedRoute>
                  <DashboardPage />
              </ProtectedRoute>
            } />

            <Route path="/admin/mensajes" element={
              <ProtectedRoute>
                  <AdminMensajes />
              </ProtectedRoute>
            } />

            <Route path="/admin/propiedades" element={
                <ProtectedRoute>
                    <AdminPropiedades />
                </ProtectedRoute>
            } />
            <Route path="/admin/propiedades/nueva" element={
                <ProtectedRoute>
                    <AdminFormulario />
                </ProtectedRoute>
            } />
            <Route path="/admin/propiedades/editar/:id" element={
                <ProtectedRoute>
                    <AdminFormulario />
                </ProtectedRoute>
            } />
            <Route path="/admin/configuracion" element={
              <ProtectedRoute>
                  <AdminConfig />
              </ProtectedRoute>
            } />

            <Route path="*" element={<NotFoundPage />} />

          </Routes>
          </Suspense>
        </Layout>
        </ConsultaProvider>
      </BrowserRouter>
      <Analytics />
    </main>
  );
}

export default App;