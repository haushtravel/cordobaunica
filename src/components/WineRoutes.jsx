import React from 'react';
import { motion } from 'framer-motion';
import { Wine } from 'lucide-react';
import { Button } from '@/components/ui/button';

const WineRoutes = ({ language = 'es' }) => {
  const translations = {
    es: {
      title: 'Caminos del Vino',
      description: 'Córdoba te invita a un viaje sensorial por sus bodegas y viñedos. Descubre la historia de la vitivinicultura jesuita que se remonta al siglo XVII y degusta vinos de altura con identidad propia, como el Pinot Noir, Malbec e Isabella, rodeado de paisajes serranos inolvidables. La provincia es pionera en la producción de vino en Argentina y hoy sus rutas ofrecen una combinación perfecta de tradición, innovación y enoturismo.',
      cta: 'Descubrir Nuestras Bodegas',
    },
    pt: {
      title: 'Caminhos do Vinho',
      description: 'Córdoba convida você para uma viagem sensorial por suas vinícolas e vinhedos. Descubra a história da viticultura jesuíta que remonta ao século XVII e deguste vinhos de altitude com identidade própria, como Pinot Noir, Malbec e Isabella, cercado por paisagens serranas inesquecíveis. A província é pioneira na produção de vinho na Argentina e hoje suas rotas oferecem uma combinação perfeita de tradição, inovação e enoturismo.',
      cta: 'Descubra Nossas Vinícolas',
    },
    en: {
      title: 'Wine Roads',
      description: 'Córdoba invites you on a sensory journey through its wineries and vineyards. Discover the history of Jesuit winemaking dating back to the 17th century and taste high-altitude wines with their own identity, such as Pinot Noir, Malbec, and Isabella, surrounded by unforgettable mountain landscapes. The province is a pioneer in wine production in Argentina, and today its routes offer a perfect combination of tradition, innovation, and wine tourism.',
      cta: 'Discover Our Wineries',
    },
  };

  const t = translations[language];

  const mapUrl = "https://www.google.com/maps/d/u/0/viewer?mid=1aZiovo0uoTPSSWHDdwOaRGqyv7hYJ9JH&femb=1&ll=-32.29495928465699%2C-63.77855045&z=7";

  return (
    <section id="wine-routes" className="py-24 bg-rose-950/5"> {/* Subtle wine/burgundy background */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 tracking-tight">
            {t.title}
          </h2>
          <p className="text-gray-600 font-light text-lg leading-relaxed">
            {t.description}
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="aspect-w-4 aspect-h-3 w-full max-w-2xl rounded-lg overflow-hidden shadow-2xl mb-8"
        >
          <img
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
            src="https://www.argentina.gob.ar/sites/default/files/vinedo_cordoba-viajaxarg.jpg"
            alt="Viñedo en las sierras de Córdoba"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <a href={mapUrl} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-lg group">
              <Wine className="w-5 h-5 mr-3" />
              {t.cta}
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default WineRoutes;