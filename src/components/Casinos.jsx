import React from 'react';
import { motion } from 'framer-motion';
import { Dice5 } from 'lucide-react';

const Casinos = ({ language = 'es' }) => {
  const translations = {
    es: {
      title: 'Casinos de Córdoba',
      description: 'Para los amantes del entretenimiento y el azar, Córdoba ofrece una variedad de casinos con una vibrante oferta de juegos, shows en vivo y gastronomía de primer nivel. Ya sea en la ciudad capital o en los principales valles turísticos, encontrarás un espacio para probar tu suerte y disfrutar de una noche diferente en un ambiente sofisticado y emocionante.',
    },
    pt: {
      title: 'Cassinos de Córdoba',
      description: 'Para os amantes do entretenimento e do jogo, Córdoba oferece uma variedade de cassinos com uma vibrante oferta de jogos, shows ao vivo e gastronomia de primeira linha. Seja na cidade capital ou nos principais vales turísticos, você encontrará um espaço para testar sua sorte e desfrutar de uma noite diferente em um ambiente sofisticado e emocionante.',
    },
    en: {
      title: 'Casinos of Córdoba',
      description: 'For lovers of entertainment and chance, Córdoba offers a variety of casinos with a vibrant array of games, live shows, and top-tier gastronomy. Whether in the capital city or in the main tourist valleys, you will find a place to test your luck and enjoy a different kind of night in a sophisticated and exciting atmosphere.',
    },
  };

  const t = translations[language];

  return (
    <section id="casinos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <Dice5 className="w-10 h-10 text-emerald-600" />
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight">
              {t.title}
            </h2>
          </div>
          <p className="text-gray-600 font-light text-lg mb-8 leading-relaxed">
            {t.description}
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="rounded-lg overflow-hidden shadow-2xl"
        >
          <img
            className="w-full h-full object-cover"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTszFgoJrLt1QaejBIjDWpf_A8e4uIMv4087g&s"
            alt="Mapa de casinos en Córdoba"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Casinos;