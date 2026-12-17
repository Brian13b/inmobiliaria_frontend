import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules'; 
import { api } from '../services/api';
import { optimizarCloudinary } from '../seo/comun.js';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation'; 

interface Slide { image: string; title: string; subtitle: string }

const IMAGEN_RESPALDO = "https://images.unsplash.com/photo-1600596542815-e32c53048057?auto=format&fit=crop&w=1600&q=70";
const CACHE_KEY = 'hero-slides-v1';

// Se guardan los últimos slides: en las visitas siguientes el hero aparece al instante,
// sin esperar a la API y sin mostrar una foto provisoria que después cambia.
const leerCache = (): Slide[] | null => {
  try {
    const crudo = localStorage.getItem(CACHE_KEY);
    const datos = crudo ? JSON.parse(crudo) : null;
    return Array.isArray(datos) && datos.length > 0 ? datos : null;
  } catch { return null; }
};

const slideRespaldo = (): Slide[] => [{ image: IMAGEN_RESPALDO, title: "INMOBILIARIA BOTTAZZI", subtitle: "Tu lugar nos importa" }];

export const Hero = () => {
  // null = todavía sin datos: se muestra el fondo oscuro del hero, sin imagen provisoria
  const [slides, setSlides] = useState<Slide[] | null>(leerCache);

  useEffect(() => {
    api.get('/Configuracion')
      .then(res => {
        const data = res.data;
        const nuevos: Slide[] = [];

        if (data.heroImagenUrl) {
          nuevos.push({
            image: data.heroImagenUrl,
            title: data.heroTitulo || "INMOBILIARIA BOTTAZZI",
            subtitle: data.heroSubtitulo || "Propiedades de Exclusividad"
          });
        }
        if (data.heroImagenUrl2) {
          nuevos.push({
            image: data.heroImagenUrl2,
            title: data.heroTitulo2 || data.heroTitulo || "INVERSIONES ÚNICAS",
            subtitle: data.heroSubtitulo2 || data.heroSubtitulo || "Tu oportunidad es ahora"
          });
        }

        if (nuevos.length === 0) {
          setSlides(slideRespaldo());
          return;
        }
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(nuevos)); } catch { /* sin espacio: se ignora */ }
        setSlides(nuevos);
      })
      .catch(() => setSlides(prev => prev ?? slideRespaldo()));
  }, []);

  return (
    <section className="relative h-[550px] md:h-[750px] w-full bg-brand-dark overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        effect="fade"
        speed={1000}
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true} 
        loop={(slides?.length ?? 0) > 1}
        className="h-full w-full hero-swiper"
      >
        {(slides ?? []).map((slide, index) => (
          <SwiperSlide key={index} className="relative h-full w-full">
            <div className="absolute inset-0">
              <img 
                src={optimizarCloudinary(slide.image, 'f_auto,q_auto,w_1600')} 
                alt={slide.title} 
                width={1600}
                height={900}
                className="w-full h-full object-cover" 
                fetchPriority={index === 0 ? "high" : "auto"}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                onError={(e) => {
                  // Si la imagen cargada en el admin ya no existe, se muestra la de respaldo
                  const img = e.currentTarget;
                  if (img.dataset.respaldo !== '1') { img.dataset.respaldo = '1'; img.src = IMAGEN_RESPALDO; }
                }}
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* Contenido Central */}
            <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">
              <p className="font-display text-5xl md:text-6xl lg:text-8xl tracking-tight drop-shadow-2xl mb-8 uppercase max-w-5xl">
                {slide.title}
              </p>
              <div className="animate-fade-in-up">
                <p className="font-body text-[10px] md:text-xs font-bold tracking-[0.4em] bg-brand-light text-brand-dark px-10 py-4 rounded-sm shadow-2xl uppercase">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style>{`
        /* Personalización de las flechas de navegación */
        .hero-swiper .swiper-button-next,
        .hero-swiper .swiper-button-prev {
          color: white;
          transition: all 0.3s;
          display: none;
        }
        @media (min-width: 768px) {
          .hero-swiper .swiper-button-next,
          .hero-swiper .swiper-button-prev {
            display: flex;
          }
        }

        .hero-swiper .swiper-button-next:hover,
        .hero-swiper .swiper-button-prev:hover {
          color: #d8bf9f;
        }

        .hero-swiper .swiper-button-next:after,
        .hero-swiper .swiper-button-prev:after {
          font-size: 24px;
          font-weight: bold;
        }

        .hero-swiper .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.3;
          width: 8px;
          height: 8px;
          transition: all 0.3s ease;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          background: #d8bf9f !important;
          opacity: 1;
          width: 30px;
          border-radius: 4px;
        }
        .hero-swiper .swiper-pagination {
          bottom: 40px !important;
        }
      `}</style>
    </section>
  );
};