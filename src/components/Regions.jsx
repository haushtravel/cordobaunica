import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const Regions = ({ language }) => {
  const translations = {
    es: {
      title: 'Qué Visitar',
      subtitle: 'Regiones únicas para explorar',
      featured_regions: [
        {
          name: 'Mar de Ansenuza',
          description: 'Parque Nacional con la laguna salada más grande de Sudamérica. Paraíso para el avistaje de flamencos y fauna autóctona.',
          alt: 'Vista aérea de la laguna Mar de Ansenuza con flamencos rosados.',
          image_url: 'https://i.postimg.cc/h4THBDfH/Atardecer-en-Miramar-de-Ansenuza-Ph-Hugo-Giraudo-2.jpg'
        },
        {
          name: 'Norte Cordobés',
          description: 'Un viaje al pasado colonial y al legado de los pueblos originarios, con paisajes de serranías y postas históricas.',
          alt: 'Iglesia histórica de adobe en el Norte Cordobés bajo un cielo azul.',
          image_url: 'https://i.postimg.cc/RhLsn0t7/tfoto-7-iglesia-v-tulumba.jpg'
        },
        {
          name: 'Salinas Grandes',
          description: 'Un inmenso desierto de sal que crea un paisaje surrealista y deslumbrante, ideal para fotografías únicas y atardeceres inolvidables.',
          alt: 'Extenso desierto de sal de Salinas Grandes al atardecer.',
          image_url: 'https://i.postimg.cc/bvnRtJch/Salinas-grandes-5-scaled.jpg'
        },
      ],
      regions: [
        { name: 'Valle de Calamuchita', description: 'Paisajes serranos, ríos cristalinos y pueblos pintorescos.' },
        { name: 'Valle de Punilla', description: 'Combina entretenimiento, deportes y belleza natural.' },
        { name: 'Valle de Traslasierra', description: 'Clima cálido, ideal para desconectar y disfrutar la tranquilidad.' },
        { name: 'Sierras Chicas', description: 'Cercanía a la capital, pueblos coloniales y vistas panorámicas.' },
        { name: 'Región Este', description: 'Llanuras fértiles y tradiciones gauchas.' },
        { name: 'Región Sur', description: 'Pampas onduladas y estancias históricas.' }
      ]
    },
    pt: {
      title: 'O Que Visitar',
      subtitle: 'Regiões únicas para explorar',
      featured_regions: [
        {
          name: 'Mar de Ansenuza',
          description: 'Parque Nacional com a maior lagoa salgada da América do Sul. Paraíso para observação de flamingos.',
          alt: 'Vista aérea da lagoa Mar de Ansenuza com flamingos cor-de-rosa.',
          image_url: 'https://i.postimg.cc/h4THBDfH/Atardecer-en-Miramar-de-Ansenuza-Ph-Hugo-Giraudo-2.jpg'
        },
        {
          name: 'Norte de Córdoba',
          description: 'Uma viagem ao passado colonial e ao legado dos povos originários, com paisagens de serras e postos históricos.',
          alt: 'Igreja histórica de adobe no Norte de Córdoba sob um céu azul.',
          image_url: 'https://i.postimg.cc/RhLsn0t7/tfoto-7-iglesia-v-tulumba.jpg'
        },
        {
          name: 'Salinas Grandes',
          description: 'Um imenso deserto de sal que cria uma paisagem surreal e deslumbrante, ideal para fotografias únicas e pores do sol inesquecíveis.',
          alt: 'Extenso deserto de sal de Salinas Grandes ao entardecer.',
          image_url: 'https://i.postimg.cc/bvnRtJch/Salinas-grandes-5-scaled.jpg'
        },
      ],
      regions: [
        { name: 'Vale de Calamuchita', description: 'Paisagens serranas, rios cristalinos e vilarejos pitorescos.' },
        { name: 'Vale de Punilla', description: 'Combina entretenimento, esportes e beleza natural.' },
        { name: 'Vale de Traslasierra', description: 'Clima quente, ideal para desconectar e desfrutar da tranquilidade.' },
        { name: 'Sierras Chicas', description: 'Proximidade à capital, vilarejos coloniais e vistas panorâmicas.' },
        { name: 'Região Leste', description: 'Planícies férteis e tradições gaúchas.' },
        { name: 'Região Sul', description: 'Pampas ondulados e estâncias históricas.' }
      ]
    },
    en: {
      title: 'What to Visit',
      subtitle: 'Unique regions to explore',
      featured_regions: [
        {
          name: 'Ansenuza Sea',
          description: "National Park with South America's largest salt lagoon. A paradise for flamingo and wildlife watching.",
          alt: 'Aerial view of the Ansenuza Sea lagoon with pink flamingos.',
          image_url: 'https://i.postimg.cc/h4THBDfH/Atardecer-en-Miramar-de-Ansenuza-Ph-Hugo-Giraudo-2.jpg'
        },
        {
          name: 'Northern Córdoba',
          description: 'A journey to the colonial past and the legacy of native peoples, with mountain landscapes and historic posts.',
          alt: 'Historic adobe church in Northern Córdoba under a blue sky.',
          image_url: 'https://i.postimg.cc/RhLsn0t7/tfoto-7-iglesia-v-tulumba.jpg'
        },
        {
          name: 'Salinas Grandes',
          description: 'An immense salt desert that creates a surreal and dazzling landscape, ideal for unique photographs and unforgettable sunsets.',
          alt: 'Vast salt desert of Salinas Grandes at sunset.',
          image_url: 'https://i.postimg.cc/bvnRtJch/Salinas-grandes-5-scaled.jpg'
        },
      ],
      regions: [
        { name: 'Calamuchita Valley', description: 'Mountain landscapes, crystal-clear rivers, and picturesque towns.' },
        { name: 'Punilla Valley', description: 'Combines entertainment, sports, and natural beauty.' },
        { name: 'Traslasierra Valley', description: 'Warm climate, ideal for disconnecting and enjoying tranquility.' },
        { name: 'Sierras Chicas', description: 'Close to the capital, colonial towns, and panoramic views.' },
        { name: 'Eastern Region', description: 'Fertile plains and gaucho traditions.' },
        { name: 'Southern Region', description: 'Rolling pampas and historic estancias.' }
      ]
    }
  };

  const t = translations[language];

  return (
    <section id="regions" className="py-24 bg-stone-50">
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

        {/* Featured Regions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {t.featured_regions.map((region, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden group"
            >
              <div className="relative h-64">
                <img src={region.image_url} alt={region.alt} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <h3 className="absolute bottom-0 left-0 p-6 text-3xl font-medium text-white">{region.name}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 font-light leading-relaxed">{region.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Regions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.regions.map((region, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center space-x-3 mb-2">
                <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <h4 className="text-lg font-medium text-gray-900">{region.name}</h4>
              </div>
              <p className="text-gray-600 font-light text-sm">{region.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Regions;