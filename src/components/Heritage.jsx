import React from 'react';
import { motion } from 'framer-motion';
import { Church } from 'lucide-react';

const Heritage = ({ language = 'es' }) => {
  const translations = {
    es: {
      title: 'Patrimonio Histórico',
      site: {
        name: 'Estancias Jesuíticas',
        description: 'Patrimonio de la Humanidad por la UNESCO, este circuito conecta un invaluable legado arquitectónico y religioso del siglo XVII. Recorre las estancias de Caroya, Jesús María, Santa Catalina, Alta Gracia y La Candelaria, y descubre la historia de la Compañía de Jesús en Córdoba a través de estos monumentos únicos.'
      }
    },
    pt: {
      title: 'Patrimônio Histórico',
      site: {
        name: 'Estâncias Jesuíticas',
        description: 'Patrimônio da Humanidade pela UNESCO, este circuito conecta um inestimável legado arquitetônico e religioso do século XVII. Visite as estâncias de Caroya, Jesús María, Santa Catalina, Alta Gracia e La Candelaria, e descubra a história da Companhia de Jesus em Córdoba através destes monumentos únicos.'
      }
    },
    en: {
      title: 'Historical Heritage',
      site: {
        name: 'Jesuit Estancias',
        description: 'A UNESCO World Heritage site, this circuit connects an invaluable architectural and religious legacy from the 17th century. Tour the estancias of Caroya, Jesús María, Santa Catalina, Alta Gracia, and La Candelaria, and discover the history of the Society of Jesus in Córdoba through these unique monuments.'
      }
    }
  };

  const t = translations[language] || translations['es'];
  const site = t.site;

  return (
    <section id="heritage" className="py-24 bg-stone-100">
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
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center bg-white p-8 rounded-xl shadow-lg">
           <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="p-4"
            >
              <div className="w-16 h-16 bg-stone-700 rounded-full flex items-center justify-center mb-6">
                <Church className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-medium text-gray-900 mb-4">{site.name}</h3>
              <p className="text-gray-600 font-light leading-relaxed text-lg">{site.description}</p>
          </motion.div>
           <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-lg overflow-hidden shadow-2xl aspect-w-4 aspect-h-3"
          >
            <img
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              src="https://www.clarin.com/2021/02/25/EoHQXcARK_1200x0__1.jpg"
              alt="Estancia Jesuítica de Santa Catalina"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Heritage;