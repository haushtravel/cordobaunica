import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Sparkles } from 'lucide-react';

const MICEWellness = ({ language }) => {
  const translations = {
    es: {
      title: 'MICE & Bienestar',
      subtitle: 'Turismo de negocios y experiencias wellness',
      mice: {
        icon: Briefcase,
        title: 'Turismo MICE',
        description: 'Córdoba es un destino ideal para reuniones, incentivos, conferencias y eventos corporativos. Infraestructura moderna, centros de convenciones, hoteles de categoría internacional y conectividad aérea. Combina negocios con experiencias únicas en entornos naturales privilegiados.'
      },
      wellness: {
        icon: Sparkles,
        title: 'Turismo de Bienestar',
        description: 'Retiros de yoga y meditación en las sierras, spas con tratamientos naturales, termas, centros holísticos y experiencias de conexión con la naturaleza. Desconecta del estrés y reconecta contigo mismo en paisajes que inspiran paz y renovación.'
      }
    },
    pt: {
      title: 'MICE & Bem-estar',
      subtitle: 'Turismo de negócios e experiências wellness',
      mice: {
        icon: Briefcase,
        title: 'Turismo MICE',
        description: 'Córdoba é um destino ideal para reuniões, incentivos, conferências e eventos corporativos. Infraestrutura moderna, centros de convenções, hotéis de categoria internacional e conectividade aérea. Combina negócios com experiências únicas em ambientes naturais privilegiados.'
      },
      wellness: {
        icon: Sparkles,
        title: 'Turismo de Bem-estar',
        description: 'Retiros de yoga e meditação nas serras, spas com tratamentos naturais, termas, centros holísticos e experiências de conexão com a natureza. Desconecte do estresse e reconecte consigo mesmo em paisagens que inspiram paz e renovação.'
      }
    },
    en: {
      title: 'MICE & Wellness',
      subtitle: 'Business tourism and wellness experiences',
      mice: {
        icon: Briefcase,
        title: 'MICE Tourism',
        description: 'Córdoba is an ideal destination for meetings, incentives, conferences and corporate events. Modern infrastructure, convention centers, international-class hotels and air connectivity. Combines business with unique experiences in privileged natural environments.'
      },
      wellness: {
        icon: Sparkles,
        title: 'Wellness Tourism',
        description: 'Yoga and meditation retreats in the mountains, spas with natural treatments, thermal baths, holistic centers and nature connection experiences. Disconnect from stress and reconnect with yourself in landscapes that inspire peace and renewal.'
      }
    }
  };

  const t = translations[language];

  return (
    <section id="mice" className="py-24 bg-gradient-to-br from-emerald-50 to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4 tracking-tight">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 font-light">{t.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[t.mice, t.wellness].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white p-10 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-sky-600 rounded-full flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-medium text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed text-lg">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MICEWellness;