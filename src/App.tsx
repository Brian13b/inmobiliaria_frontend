import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/Home';
import { VentasPage } from './pages/Ventas';
import { AlquileresPage } from './pages/Alquileres';
import { ContactoPage } from './pages/Contacto';
import { PropiedadDetalle } from './pages/PropiedadDetalle';
import { Tasacion } from './pages/Tasacion';
import { NotFoundPage } from './pages/NotFound';
import { ConsultaProvider } from './context/ConsultaProvider';

import { LoginPage } from './pages/admin/Login';
import { DashboardPage } from './pages/admin/Dashboard';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminPropiedades } from './pages/admin/AdminPropiedades';
import { AdminFormulario } from './pages/admin/AdminFormulario';
import { AdminMensajes } from './pages/admin/AdminMensajes';
import { AdminConfig } from './pages/admin/AdminConfig';
import { Toaster } from 'react-hot-toast';
import { Analytics } from '@vercel/analytics/react';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation();
    const esAdmin = location.pathname.startsWith('/admin') || location.pathname === '/login';

    return (
        <>
            {!esAdmin && <Navbar />}
            {!esAdmin && <WhatsAppButton />}
            {children}
            {!esAdmin && <Footer />}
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
        </Layout>
        </ConsultaProvider>
      </BrowserRouter>
      <Analytics />
    </main>
  );
}

export default App;