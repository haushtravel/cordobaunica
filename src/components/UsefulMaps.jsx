import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const UsefulMaps = ({ language = 'es' }) => {
  const translations = {
    es: {
      title: 'Recursos y Mapas Útiles',
      nationalMapTitle: 'Conectividad Nacional',
      nationalMapDescription: 'Descubre cómo llegar a Córdoba desde cualquier punto de Argentina.',
      internationalMapTitle: 'Conectividad Internacional',
      internationalMapDescription: 'Explora las conexiones aéreas que unen a Córdoba con el mundo.',
      resourcesTitle: 'Recursos Útiles',
      visitCordoba: 'Visit Córdoba',
      cordobaTurismo: 'Córdoba Turismo',
    },
    pt: {
      title: 'Recursos e Mapas Úteis',
      nationalMapTitle: 'Conectividade Nacional',
      nationalMapDescription: 'Descubra como chegar a Córdoba de qualquer ponto da Argentina.',
      internationalMapTitle: 'Conectividade Internacional',
      internationalMapDescription: 'Explore as conexões aéreas que ligam Córdoba ao mundo.',
      resourcesTitle: 'Recursos Úteis',
      visitCordoba: 'Visit Córdoba',
      cordobaTurismo: 'Córdoba Turismo',
    },
    en: {
      title: 'Useful Resources & Maps',
      nationalMapTitle: 'National Connectivity',
      nationalMapDescription: 'Find out how to get to Córdoba from anywhere in Argentina.',
      internationalMapTitle: 'International Connectivity',
      internationalMapDescription: 'Explore the air connections that link Córdoba to the world.',
      resourcesTitle: 'Useful Resources',
      visitCordoba: 'Visit Córdoba',
      cordobaTurismo: 'Córdoba Turismo',
    },
  };

  const t = translations[language];

  const mapContainerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="useful-maps" className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-3 tracking-tight">
            {t.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            variants={mapContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{t.nationalMapTitle}</h3>
            <p className="text-gray-600 font-light mb-4">{t.nationalMapDescription}</p>
            <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <img src="https://visitcordoba.ar/wp-content/uploads/2023/11/mapa-nacional.jpg" alt="Mapa de conectividad nacional de Córdoba" className="w-full h-auto object-cover" />
            </div>
          </motion.div>

          <motion.div
            variants={mapContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{t.internationalMapTitle}</h3>
            <p className="text-gray-600 font-light mb-4">{t.internationalMapDescription}</p>
            <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <img src="https://visitcordoba.ar/wp-content/uploads/2024/05/Mapa-conectividad-internacional-1.jpg" alt="Mapa de conectividad internacional de Córdoba" className="w-full h-auto object-cover" />
            </div>
          </motion.div>
        </div>
        
        <div className="text-center mt-20 border-t pt-10">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.resourcesTitle}</h3>
            <div className="flex justify-center items-center space-x-8">
                <a href="https://visitcordoba.ar" target="_blank" rel="noopener noreferrer" className="flex items-center text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-300 font-medium">
                    {t.visitCordoba}
                    <ExternalLink className="w-4 h-4 ml-2" />
                </a>
                 <a href="https://cordobaturismo.gov.ar/" target="_blank" rel="noopener noreferrer" className="flex items-center text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-300 font-medium">
                    {t.cordobaTurismo}
                    <ExternalLink className="w-4 h-4 ml-2" />
                </a>
            </div>
        </div>

      </div>
    </section>
  );
};

export default UsefulMaps;