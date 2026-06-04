import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button'; // Import Button component

const golfData = {
  es: {
    title: 'Golf en Córdoba',
    description: 'Córdoba es la cuna de grandes jugadores de golf a nivel profesional, y se ha instalado gracias a su tradición, la infraestructura de servicios y la oferta de sus campos en un lugar indiscutido para la práctica del deporte. Córdoba concentra más del 10 por ciento de los golfistas matriculados que tiene la Argentina y cuenta con más de 40 campos de golf, la mayoría de ellos de 18 hoyos. Estos datos reflejan a simple vista la trascendencia que tiene este deporte en esta provincia que es un motor para el desarrollo del golf en el país.',
    imageAlt: 'Campo de golf con montañas al fondo',
    buttonText: 'Descubrí nuestros mejores campos aqui!'
  },
  en: {
    title: 'Golf in Córdoba',
    description: 'Córdoba is the birthplace of great professional golf players, and thanks to its tradition, service infrastructure, and the variety of its courses, it has become an undisputed place for practicing the sport. Córdoba concentrates more than 10 percent of Argentina\'s registered golfers and boasts over 40 golf courses, most of them 18-hole. These figures clearly reflect the importance of this sport in the province, which acts as a driving force for golf development in the country.',
    imageAlt: 'Golf course with mountains in the background',
    buttonText: 'Discover our best courses here!'
  },
  pt: {
    title: 'Golfe em Córdoba',
    description: 'Córdoba é o berço de grandes jogadores de golfe profissionais e se estabeleceu, graças à sua tradição, infraestrutura de serviços e à oferta de seus campos, como um local indiscutível para a prática do esporte. Córdoba concentra mais de 10 por cento dos golfistas registrados na Argentina e possui mais de 40 campos de golfe, a maioria deles com 18 buracos. Esses dados refletem claramente a transcendência que este esporte tem nesta província, que é um motor para o desenvolvimento do golfe no país.',
    imageAlt: 'Campo de golfe com montanhas ao fundo',
    buttonText: 'Descubra nossos melhores campos aqui!'
  }
};

const Golf = ({ language }) => {
  const t = golfData[language];

  return (
    <section
      id="golf"
      className="py-20 bg-gradient-to-b from-emerald-50 via-sky-100 to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-700 font-light max-w-3xl mx-auto">
            {t.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500"
        >
          <img
            src="https://static.cdn.cadena3.com/admin/playerswf/fotos/ARCHI_11045001200x771.jpg"
            alt={t.imageAlt}
            className="w-full h-auto max-h-[600px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button
            asChild
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg px-8 py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <a href="https://drive.google.com/file/d/1rQCGRh58X_xzH4ORK9GIKMzH6sPnROS_/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              {t.buttonText}
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Golf;