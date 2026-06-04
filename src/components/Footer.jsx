import React from 'react';
import { motion } from 'framer-motion';

const Footer = ({ language }) => {
  const translations = {
    es: {
      tagline: 'Córdoba Única',
      description: 'Naturaleza, cultura e historia en un solo destino.',
      rights: '© 2025 Córdoba Única. Todos los derechos reservados.'
    },
    pt: {
      tagline: 'Córdoba Única',
      description: 'Natureza, cultura e história em um só destino.',
      rights: '© 2025 Córdoba Única. Todos os direitos reservados.'
    },
    en: {
      tagline: 'Córdoba Única',
      description: 'Nature, culture and history in one destination.',
      rights: '© 2025 Córdoba Única. All rights reserved.'
    }
  };

  const t = translations[language];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-3xl font-light tracking-tight mb-4">
            {t.tagline}
          </p>
          <p className="text-gray-400 font-light mb-8 max-w-md mx-auto">{t.description}</p>
          <p className="text-sm text-gray-500 font-light">{t.rights}</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;