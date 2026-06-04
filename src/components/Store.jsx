import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Store = ({ language }) => {
  const translations = {
    es: {
      title: 'Tienda de Experiencias',
      subtitle: 'Compra tu próxima aventura en Córdoba',
      experiences: [
        {
          title: 'Escapada Romántica en Calamuchita',
          duration: '3 Días / 2 Noches',
          price: '$AR 120.000',
          description: 'Alojamiento boutique, cena con velas y tour de viñedos.',
          img: 'Romantic getaway in a cozy cabin'
        },
        {
          title: 'Aventura 4x4 en Altas Cumbres',
          duration: 'Día Completo',
          price: '$AR 45.000',
          description: 'Recorrido off-road, trekking y almuerzo criollo.',
          img: '4x4 vehicle on a mountain road'
        },
        {
          title: 'Retiro de Yoga en Traslasierra',
          duration: '4 Días / 3 Noches',
          price: '$AR 95.000',
          description: 'Clases diarias de yoga, meditación y comida vegetariana.',
          img: 'People doing yoga outdoors with a mountain view'
        }
      ],
      button: 'Ver Experiencia'
    },
    pt: {
      title: 'Loja de Experiências',
      subtitle: 'Compre sua próxima aventura em Córdoba',
      experiences: [
        {
          title: 'Escapada Romântica em Calamuchita',
          duration: '3 Dias / 2 Noites',
          price: 'R$ 1.500',
          description: 'Hospedagem boutique, jantar à luz de velas e tour por vinhedos.',
          img: 'Romantic getaway in a cozy cabin'
        },
        {
          title: 'Aventura 4x4 nas Altas Cumbres',
          duration: 'Dia Inteiro',
          price: 'R$ 550',
          description: 'Passeio off-road, trekking e almoço crioulo.',
          img: '4x4 vehicle on a mountain road'
        },
        {
          title: 'Retiro de Yoga em Traslasierra',
          duration: '4 Dias / 3 Noites',
          price: 'R$ 1.200',
          description: 'Aulas diárias de ioga, meditação e comida vegetariana.',
          img: 'People doing yoga outdoors with a mountain view'
        }
      ],
      button: 'Ver Experiência'
    },
    en: {
      title: 'Experience Store',
      subtitle: 'Purchase your next adventure in Córdoba',
      experiences: [
        {
          title: 'Romantic Getaway in Calamuchita',
          duration: '3 Days / 2 Nights',
          price: '$USD 150',
          description: 'Boutique accommodation, candlelight dinner, and vineyard tour.',
          img: 'Romantic getaway in a cozy cabin'
        },
        {
          title: '4x4 Adventure in Altas Cumbres',
          duration: 'Full Day',
          price: '$USD 55',
          description: 'Off-road tour, trekking, and traditional lunch.',
          img: '4x4 vehicle on a mountain road'
        },
        {
          title: 'Yoga Retreat in Traslasierra',
          duration: '4 Days / 3 Nights',
          price: '$USD 120',
          description: 'Daily yoga classes, meditation, and vegetarian meals.',
          img: 'People doing yoga outdoors with a mountain view'
        }
      ],
      button: 'View Experience'
    }
  };

  const t = translations[language];

  return (
    <section id="store" className="py-24 bg-stone-50">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-56">
                <img className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" alt={exp.title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-medium text-emerald-600">{exp.duration}</span>
                  <span className="text-lg font-semibold text-gray-800">{exp.price}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 leading-tight">{exp.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed mb-6 h-16">{exp.description}</p>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white group-hover:tracking-wider transition-all duration-300">
                  {t.button}
                  <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Store;