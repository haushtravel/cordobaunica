import React from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed } from 'lucide-react';

const GastronomicRoutes = ({ language }) => {
  const translations = {
    es: {
      title: 'Rutas Gastronómicas',
      subtitle: 'Sabores auténticos de Córdoba',
      routes: [
        {
          name: 'Camino de la Miel',
          description: 'Descubre la producción artesanal de miel en las sierras. Visita apiarios, degusta variedades únicas y aprende sobre la apicultura sustentable.'
        },
        {
          name: 'Camino del Olivo',
          description: 'Recorre olivares centenarios y almazaras boutique. Cata aceites de oliva premium y conoce el proceso de elaboración.'
        },
        {
          name: 'Camino del Queso',
          description: 'Explora queserías artesanales en los valles. Degusta quesos de cabra, oveja y vaca con denominación de origen.'
        },
        {
          name: 'Cocinas Tradicionales',
          description: 'Empanadas cordobesas, locro, asado criollo y alfajores. Sabores que cuentan la historia de la región.'
        }
      ]
    },
    pt: {
      title: 'Rotas Gastronômicas',
      subtitle: 'Sabores autênticos de Córdoba',
      routes: [
        {
          name: 'Caminho do Mel',
          description: 'Descubra a produção artesanal de mel nas serras. Visite apiários, deguste variedades únicas e aprenda sobre apicultura sustentável.'
        },
        {
          name: 'Caminho da Oliveira',
          description: 'Percorra olivais centenários e lagares boutique. Deguste azeites de oliva premium e conheça o processo de elaboração.'
        },
        {
          name: 'Caminho do Queijo',
          description: 'Explore queijarias artesanais nos vales. Deguste queijos de cabra, ovelha e vaca com denominação de origem.'
        },
        {
          name: 'Cozinhas Tradicionais',
          description: 'Empanadas cordobesas, locro, assado crioulo e alfajores. Sabores que contam a história da região.'
        }
      ]
    },
    en: {
      title: 'Gastronomic Routes',
      subtitle: 'Authentic flavors of Córdoba',
      routes: [
        {
          name: 'Honey Trail',
          description: 'Discover artisanal honey production in the mountains. Visit apiaries, taste unique varieties and learn about sustainable beekeeping.'
        },
        {
          name: 'Olive Trail',
          description: 'Tour century-old olive groves and boutique mills. Taste premium olive oils and learn about the production process.'
        },
        {
          name: 'Cheese Trail',
          description: 'Explore artisanal cheese dairies in the valleys. Taste goat, sheep and cow cheeses with designation of origin.'
        },
        {
          name: 'Traditional Cuisines',
          description: 'Córdoba empanadas, locro, criollo barbecue and alfajores. Flavors that tell the region\'s story.'
        }
      ]
    }
  };

  const t = translations[language];

  return (
    <section id="gastronomy" className="py-24 bg-amber-50">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.routes.map((route, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <UtensilsCrossed className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-medium text-gray-900 mb-3">{route.name}</h3>
                  <p className="text-gray-600 font-light leading-relaxed">{route.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GastronomicRoutes;