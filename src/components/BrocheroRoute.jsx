import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const BrocheroRoute = ({ language = 'es' }) => {
  const translations = {
    es: {
      title: 'Brochero y la Cabalgata Brocheriana',
      description: 'Revive la historia y la fe recorriendo los mismos senderos que el Santo Cura Brochero. Una experiencia única que combina espiritualidad, tradición y los imponentes paisajes de las Altas Cumbres.',
      cta: 'Conocé más sobre la ruta',
    },
    pt: {
      title: 'Brochero e a Cavalgada Brocheriana',
      description: 'Reviva a história e a fé percorrendo as mesmas trilhas do Santo Cura Brochero. Uma experiência única que combina espiritualidade, tradição e as imponentes paisagens das Altas Cumbres.',
      cta: 'Saiba mais sobre a rota',
    },
    en: {
      title: 'Brochero and the Brocheriana Horseback Ride',
      description: 'Relive history and faith by traveling the same paths as Saint Cura Brochero. A unique experience that combines spirituality, tradition, and the stunning landscapes of the High Peaks.',
      cta: 'Learn more about the route',
    },
  };

  const t = translations[language];

  return (
    <section id="brochero-route" className="bg-gray-50 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            <div className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden shadow-2xl">
              <img
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                alt="Gauchos a caballo en las sierras de Córdoba, representando la Cabalgata Brocheriana"
                src="https://fotos.perfil.com/2025/03/07/trim/1280/720/cabalgata-brocheriana-1980261.jpg" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4 tracking-tight">
              {t.title}
            </h2>
            <p className="text-gray-600 font-light text-lg mb-8">
              {t.description}
            </p>
            <a
              href="https://caminodebrochero.tur.ar/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-amber-600 text-white font-medium px-6 py-3 rounded-md hover:bg-amber-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              {t.cta}
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrocheroRoute;