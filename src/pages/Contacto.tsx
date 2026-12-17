import { useState } from 'react';
import { MapPin, Phone, Mail, Send, Loader2, User, Clock } from 'lucide-react';
import { enviarMensaje } from '../services/api';
import { SEO } from '../components/SEO';
import { PAGINAS } from '../seo/paginas.js';
import { whatsappUrl, DIRECCION, CIUDAD, TELEFONO_VISIBLE, EMAIL, telUrl, mailtoUrl, HORARIOS } from '../config/negocio';
import { CampoTrampa } from '../components/CampoTrampa';
import { esSpam } from '../utils/antispam';
import { detalleErrorEnvio } from '../utils/errorEnvio';
import { ResultadoEnvio, type ResultadoEnvioData } from '../components/ResultadoEnvio';
import toast from 'react-hot-toast';

export const ContactoPage = () => {
  const [form, setForm] = useState({ nombre: "", apellido: "", email: "", telefono: "", mensaje: "" });
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<ResultadoEnvioData | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (esSpam(e)) return; // bot: se descarta en silencio
    setEnviando(true);
    setResultado(null);
    const mensajeCompleto = `CONSULTA WEB\n\nNombre: ${form.nombre} ${form.apellido}\nEmail: ${form.email}\nTel: ${form.telefono}\n\n${form.mensaje}`;
    
    try {
        await enviarMensaje({
            nombre: `${form.nombre} ${form.apellido}`,
            email: form.email,
            telefono: form.telefono,
            contenido: form.mensaje
        });
        toast.success("¡Consulta enviada!");
        setResultado({ ok: true, whatsappUrl: whatsappUrl(mensajeCompleto) });
        setForm({ nombre: "", apellido: "", email: "", telefono: "", mensaje: "" }); 
    } catch (error) {
        toast.error("No pudimos enviar tu mensaje.");
        // Se conservan los datos del formulario y se ofrece WhatsApp para no perder la consulta
        setResultado({ ok: false, whatsappUrl: whatsappUrl(mensajeCompleto), detalle: detalleErrorEnvio(error) });
    } finally { setEnviando(false); }
  };

  const inputClass = "w-full bg-gray-50 border border-brand-light/40 rounded-lg p-3 pl-10 outline-none focus:border-brand-primary transition text-brand-dark";

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 font-body">
      <SEO title={PAGINAS['/contacto'].title} description={PAGINAS['/contacto'].description} />
      
      <div className="container mx-auto px-8 md:px-16 lg:px-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Info de Contacto */}
          <div className="space-y-8">
            <div>
              <span className="text-brand-primary font-bold tracking-[0.3em] uppercase text-sm">Atención Personalizada</span>
              <h1 className="font-display text-5xl md:text-7xl text-brand-dark mt-4 mb-6">Estamos para <span className="italic text-brand-primary/80">ayudarte.</span></h1>
            </div>
            
            <div className="space-y-6">
              {[
                { icon: MapPin, title: "Oficina", text: `${DIRECCION}, ${CIUDAD}`, href: "https://maps.app.goo.gl/ju1gJYCtHrYJmoy49" },
                { icon: Phone, title: "WhatsApp", text: TELEFONO_VISIBLE, href: telUrl },
                { icon: Mail, title: "Email", text: EMAIL, href: mailtoUrl },
                ...(HORARIOS.length > 0 ? [{ icon: Clock, title: "Horarios", text: HORARIOS.map(h => `${h.dias}: ${h.horas}`).join(" · "), href: undefined as string | undefined }] : [])
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5 p-4 rounded-2xl border border-gray-100 hover:border-brand-light transition-colors overflow-auto">
                  <div className="bg-brand-light/20 p-3 rounded-xl"><item.icon className="w-6 h-6 text-brand-primary" /></div>
                  <div>
                    <p className="text-lg font-bold text-brand-muted uppercase tracking-widest">{item.title}</p>
                    {item.href
                      ? <a href={item.href} {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-brand-dark font-medium hover:text-brand-primary transition-colors">{item.text}</a>
                      : <p className="text-brand-dark font-medium">{item.text}</p>}
                  </div>
                </div>
              ))}
            </div>

            { /* Mapa */}
            <div className="h-80 bg-gray-200 rounded-3xl overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative group">
                <iframe 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    title="Ubicación Inmobiliaria Bottazzi"
                    style={{ filter: 'grayscale(0.1) contrast(1.1)' }}
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-60.517621,-31.743273,-60.515621,-31.742073&layer=mapnik&marker=-31.742673,-60.516621"
                ></iframe>
                <div className="absolute bottom-4 right-4 z-20">
                    <a 
                        href="https://maps.app.goo.gl/ju1gJYCtHrYJmoy49" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-white/90 backdrop-blur-sm text-brand-dark text-[10px] font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2 hover:bg-brand-primary hover:text-white transition-all uppercase tracking-wider"
                    >
                        <MapPin size={12} /> Ver en Google Maps
                    </a>
                </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:sticky lg:top-32">
            <form onSubmit={handleSubmit} className="relative bg-white p-8 md:p-10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 space-y-4">
              <CampoTrampa />
              <div className="text-center mb-6">
                  <h2 className="font-display text-2xl text-brand-dark">Envianos un mensaje</h2>
                  <p className="text-brand-muted text-sm font-body">Dejanos tus datos y nos comunicamos con vos. También podés escribirnos por WhatsApp.</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="relative"><User className="absolute left-3 top-3.5 text-brand-primary w-5 h-5" /><input required name="nombre" placeholder="Nombre" className={inputClass} value={form.nombre} onChange={handleChange} /></div>
                <div className="relative"><User className="absolute left-3 top-3.5 text-brand-primary w-5 h-5" /><input name="apellido" placeholder="Apellido (opcional)" className={inputClass} value={form.apellido} onChange={handleChange} /></div>
              </div>
              <div className="relative"><Mail className="absolute left-3 top-3.5 text-brand-primary w-5 h-5" /><input name="email" type="email" placeholder="Email (opcional)" className={inputClass} value={form.email} onChange={handleChange} /></div>
              <div className="relative"><Phone className="absolute left-3 top-3.5 text-brand-primary w-5 h-5" /><input required name="telefono" type="tel" placeholder="Teléfono" className={inputClass} value={form.telefono} onChange={handleChange} /></div>
              <textarea required name="mensaje" rows={4} placeholder="¿En qué podemos ayudarte?" className="w-full bg-gray-50 border border-brand-light/40 rounded-lg p-4 outline-none focus:border-brand-primary transition text-brand-dark resize-none font-body" value={form.mensaje} onChange={handleChange}></textarea>
              
              {resultado && <ResultadoEnvio resultado={resultado} />}
              <button disabled={enviando} className="w-full bg-brand-dark text-white font-bold py-4 rounded-lg hover:bg-brand-primary transition flex items-center justify-center gap-3 tracking-widest text-sm">
                {enviando ? <Loader2 className="animate-spin" /> : <Send className="w-4 h-4" />}
                {enviando ? "ENVIANDO..." : "ENVIAR CONSULTA"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};