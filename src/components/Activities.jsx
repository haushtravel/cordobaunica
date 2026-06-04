import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Mountain, Bike, Star, Fish, Home } from 'lucide-react';

const Activities = ({ language }) => {
  const translations = {
    es: {
      title: 'Qué Hacer',
      subtitle: 'Experiencias únicas en la naturaleza',
      activities: [
        {
          icon: Leaf,
          name: 'Ecoturismo',
          description: 'Explora reservas naturales, parques nacionales y áreas protegidas. Conecta con la biodiversidad de Córdoba.'
        },
        {
          icon: Mountain,
          name: 'Senderismo',
          description: 'Recorre senderos de montaña con vistas espectaculares. Desde caminatas suaves hasta trekkings desafiantes.'
        },
        {
          icon: Bike,
          name: 'Cicloturismo',
          description: 'Rutas ciclísticas por valles y sierras. Descubre paisajes únicos sobre dos ruedas.'
        },
        {
          icon: Star,
          name: 'Astroturismo',
          description: 'Cielos despejados ideales para la observación astronómica. Experiencias nocturnas inolvidables.'
        },
        {
          icon: Fish,
          name: 'Pesca Deportiva',
          description: 'Ríos y embalses con excelentes condiciones para la pesca. Truchas, pejerreyes y más.'
        },
        {
          icon: Home,
          name: 'Turismo Rural',
          description: 'Vive la experiencia del campo argentino. Estancias, cabalgatas y tradiciones gauchas.'
        }
      ]
    },
    pt: {
      title: 'O Que Fazer',
      subtitle: 'Experiências únicas na natureza',
      activities: [
        {
          icon: Leaf,
          name: 'Ecoturismo',
          description: 'Explore reservas naturais, parques nacionais e áreas protegidas. Conecte-se com a biodiversidade de Córdoba.'
        },
        {
          icon: Mountain,
          name: 'Caminhadas',
          description: 'Percorra trilhas de montanha com vistas espetaculares. De caminhadas suaves a trekkings desafiadores.'
        },
        {
          icon: Bike,
          name: 'Cicloturismo',
          description: 'Rotas ciclísticas por vales e serras. Descubra paisagens únicas sobre duas rodas.'
        },
        {
          icon: Star,
          name: 'Astroturismo',
          description: 'Céus limpos ideais para observação astronômica. Experiências noturnas inesquecíveis.'
        },
        {
          icon: Fish,
          name: 'Pesca Esportiva',
          description: 'Rios e represas com excelentes condições para pesca. Trutas, peixes-rei e mais.'
        },
        {
          icon: Home,
          name: 'Turismo Rural',
          description: 'Viva a experiência do campo argentino. Estâncias, cavalgadas e tradições gaúchas.'
        }
      ]
    },
    en: {
      title: 'What to Do',
      subtitle: 'Unique experiences in nature',
      activities: [
        {
          icon: Leaf,
          name: 'Ecotourism',
          description: 'Explore nature reserves, national parks and protected areas. Connect with Córdoba\'s biodiversity.'
        },
        {
          icon: Mountain,
          name: 'Hiking',
          description: 'Trek mountain trails with spectacular views. From gentle walks to challenging treks.'
        },
        {
          icon: Bike,
          name: 'Cycling Tourism',
          description: 'Cycling routes through valleys and mountains. Discover unique landscapes on two wheels.'
        },
        {
          icon: Star,
          name: 'Astrotourism',
          description: 'Clear skies ideal for astronomical observation. Unforgettable nighttime experiences.'
        },
        {
          icon: Fish,
          name: 'Sport Fishing',
          description: 'Rivers and reservoirs with excellent fishing conditions. Trout, silverside and more.'
        },
        {
          icon: Home,
          name: 'Rural Tourism',
          description: 'Experience Argentine countryside life. Estancias, horseback riding and gaucho traditions.'
        }
      ]
    }
  };

  const t = translations[language];

  return (
    <section id="activities" className="py-24 bg-white">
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
          {t.activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-lg bg-gradient-to-br from-emerald-50 to-stone-50 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-medium text-gray-900 mb-3">{activity.name}</h3>
                <p className="text-gray-600 font-light leading-relaxed">{activity.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Activities;