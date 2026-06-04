import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ChevronDown } from 'lucide-react';

const scenicRoutesData = {
  es: {
    title: 'Rutas Escénicas',
    subtitle: 'Recorridos inolvidables por los paisajes de Córdoba',
    trayectoriaTitle: 'Trayectoria',
    puntosTitle: 'Puntos de Interés',
    routes: [
      {
        id: 1,
        title: 'Ruta Escénica Cumbres de Achala',
        trayectoria: 'Falda del Cañete → Mina Clavero',
        puntosDeInteres: ['Parque Nacional Quebrada del Condorito', 'Mirador Santo Brochero', 'Camino de los Puentes Colgantes', 'Nacimiento del Río Mina Clavero'],
        color: 'from-emerald-300/80 to-sky-300/80',
        textColor: 'text-emerald-800',
        image: 'https://quebradadelcondorito.com.ar/wp-content/uploads/2025/06/condor.jpg'
      },
      {
        id: 2,
        title: 'Ruta Escénica Túneles y Volcanes',
        trayectoria: 'Taninga → San Carlos Minas',
        puntosDeInteres: ['Volcanes de Pocho', 'Camino de los Túneles', 'Reserva Natural Chancaní', 'Parque Nacional Traslasierra'],
        color: 'from-sky-300/80 to-blue-300/80',
        textColor: 'text-sky-800',
        image: 'https://voydeviaje.lavoz.com.ar/resizer/9W58wGvGFFnG3xRARbBjql0nT28=/arc-anglerfish-arc2-prod-grupoclarin/public/GJ6GX5AMEJFIZKUHGXKCAJ335I.jpg'
      },
      {
        id: 3,
        title: 'Ruta Escénica de la Sierra Alta',
        trayectoria: 'Villa Carlos Paz → La Falda',
        puntosDeInteres: ['Tanti', 'Macizo Los Gigantes', 'Estancia Jesuítica La Candelaria (Patrimonio UNESCO)'],
        color: 'from-blue-300/80 to-indigo-300/80',
        textColor: 'text-blue-800',
        image: 'https://resizer.glanacion.com/resizer/v2/valle-de-los-lisos-5WPJGBWHLVCWTGIRW7ZQ54SOMM.jpg?auth=df16490c4536cdc47aa165157f14dd9689f55d745d48a7cf458679f5254c5ec3&width=1920&height=1280&quality=70&smart=true'
      },
      {
        id: 4,
        title: 'Ruta Escénica Camino El Cuadrado',
        trayectoria: 'Río Ceballos → Valle Hermoso',
        puntosDeInteres: ['Reserva Hídrica Dique La Quebrada', 'La Estancita'],
        color: 'from-indigo-300/80 to-fuchsia-300/80',
        textColor: 'text-indigo-800',
        image: 'https://images.squarespace-cdn.com/content/v1/54174ec3e4b0294e676e8131/1541983465809-QN085IRWNDUUUMADQ9II/caminodelcuadrado-2.jpg'
      },
      {
        id: 5,
        title: 'Ruta Escénica Caminos de Ongamira',
        trayectoria: 'Estancia Jesuítica Santa Catalina → Capilla del Monte',
        puntosDeInteres: ['Valle de Ongamira', 'Los Terrones', 'Cerro Uritorco', 'Estancia Santa Catalina (Patrimonio UNESCO)'],
        color: 'from-fuchsia-300/80 to-rose-300/80',
        textColor: 'text-fuchsia-800',
        image: 'https://cordobaturismo.gov.ar/wp-content/uploads/2018/09/Ongamira-1-scaled-1.jpg'
      },
      {
        id: 6,
        title: 'Ruta Escénica Camino de Ríos y Pinares',
        trayectoria: 'Falda del Carmen → Los Reartes',
        puntosDeInteres: ['Observatorio Astronómico Bosque Alegre', 'Potrero de Garay', 'Lago Los Molinos'],
        color: 'from-rose-300/80 to-amber-300/80',
        textColor: 'text-rose-800',
        image: 'https://img.evbuc.com/https%3A%2F%2Fcdn.evbuc.com%2Fimages%2F1018168263%2F2717712528481%2F1%2Foriginal.20250428-140343?w=1000&auto=format%2Ccompress&q=75&sharp=10&s=46300d55c5938fa331deac8745e68621'
      },
      {
        id: 7,
        title: 'Ruta Escénica Calamuchita de Altura',
        trayectoria: 'Villa General Belgrano → Santa Rosa de Calamuchita',
        puntosDeInteres: ['Atos Pampa', 'Villa Berna', 'La Cumbrecita', 'Yacanto'],
        color: 'from-amber-300/80 to-lime-300/80',
        textColor: 'text-amber-800',
        image: 'https://infonegocios.info/images/resize/515073-1600x900.webp'
      },
      {
        id: 8,
        title: 'Ruta Escénica Paisajes del Gran Lago',
        trayectoria: 'Amboy → Villa Rumipal',
        puntosDeInteres: ['Dique Embalse de Río Tercero', 'Central Nuclear Río Tercero', 'Villa del Dique'],
        color: 'from-lime-300/80 to-emerald-300/80',
        textColor: 'text-lime-800',
        image: 'https://cordobaturismo.gov.ar/wp-content/uploads/2018/09/VILLA-RUMIPAL-8-scaled-1.jpg'
      }
    ]
  },
  en: {
    title: 'Scenic Routes',
    subtitle: 'Unforgettable journeys through the landscapes of Córdoba',
    trayectoriaTitle: 'Trajectory',
    puntosTitle: 'Points of Interest',
    routes: [
      { id: 1, title: 'Cumbres de Achala Scenic Route', trayectoria: 'Falda del Cañete → Mina Clavero', puntosDeInteres: ['Quebrada del Condorito National Park', 'Santo Brochero Viewpoint', 'Hanging Bridges Road', 'Mina Clavero River Headwaters'], color: 'from-emerald-300/80 to-sky-300/80', textColor: 'text-emerald-800', image: 'https://quebradadelcondorito.com.ar/wp-content/uploads/2025/06/condor.jpg' },
      { id: 2, title: 'Tunnels and Volcanoes Scenic Route', trayectoria: 'Taninga → San Carlos Minas', puntosDeInteres: ['Pocho Volcanoes', 'Tunnels Road', 'Chancaní Nature Reserve', 'Traslasierra National Park'], color: 'from-sky-300/80 to-blue-300/80', textColor: 'text-sky-800', image: 'https://voydeviaje.lavoz.com.ar/resizer/9W58wGvGFFnG3xRARbBjql0nT28=/arc-anglerfish-arc2-prod-grupoclarin/public/GJ6GX5AMEJFIZKUHGXKCAJ335I.jpg' },
      { id: 3, title: 'Sierra Alta Scenic Route', trayectoria: 'Villa Carlos Paz → La Falda', puntosDeInteres: ['Tanti', 'Los Gigantes Massif', 'La Candelaria Jesuit Estancia (UNESCO Heritage)'], color: 'from-blue-300/80 to-indigo-300/80', textColor: 'text-blue-800', image: 'https://resizer.glanacion.com/resizer/v2/valle-de-los-lisos-5WPJGBWHLVCWTGIRW7ZQ54SOMM.jpg?auth=df16490c4536cdc47aa165157f14dd9689f55d745d48a7cf458679f5254c5ec3&width=1920&height=1280&quality=70&smart=true' },
      { id: 4, title: 'El Cuadrado Road Scenic Route', trayectoria: 'Río Ceballos → Valle Hermoso', puntosDeInteres: ['La Quebrada Dam Water Reserve', 'La Estancita'], color: 'from-indigo-300/80 to-fuchsia-300/80', textColor: 'text-indigo-800', image: 'https://images.squarespace-cdn.com/content/v1/54174ec3e4b0294e676e8131/1541983465809-QN085IRWNDUUUMADQ9II/caminodelcuadrado-2.jpg' },
      { id: 5, title: 'Ongamira Roads Scenic Route', trayectoria: 'Santa Catalina Jesuit Estancia → Capilla del Monte', puntosDeInteres: ['Ongamira Valley', 'Los Terrones', 'Uritorco Hill', 'Santa Catalina Estancia (UNESCO Heritage)'], color: 'from-fuchsia-300/80 to-rose-300/80', textColor: 'text-fuchsia-800', image: 'https://cordobaturismo.gov.ar/wp-content/uploads/2018/09/Ongamira-1-scaled-1.jpg' },
      { id: 6, title: 'Rivers and Pine Groves Scenic Route', trayectoria: 'Falda del Carmen → Los Reartes', puntosDeInteres: ['Bosque Alegre Astronomical Observatory', 'Potrero de Garay', 'Los Molinos Lake'], color: 'from-rose-300/80 to-amber-300/80', textColor: 'text-rose-800', image: 'https://img.evbuc.com/https%3A%2F%2Fcdn.evbuc.com%2Fimages%2F1018168263%2F2717712528481%2F1%2Foriginal.20250428-140343?w=1000&auto=format%2Ccompress&q=75&sharp=10&s=46300d55c5938fa331deac8745e68621' },
      { id: 7, title: 'High Calamuchita Scenic Route', trayectoria: 'Villa General Belgrano → Santa Rosa de Calamuchita', puntosDeInteres: ['Atos Pampa', 'Villa Berna', 'La Cumbrecita', 'Yacanto'], color: 'from-amber-300/80 to-lime-300/80', textColor: 'text-amber-800', image: 'https://infonegocios.info/images/resize/515073-1600x900.webp' },
      { id: 8, title: 'Great Lake Landscapes Scenic Route', trayectoria: 'Amboy → Villa Rumipal', puntosDeInteres: ['Río Tercero Reservoir Dam', 'Río Tercero Nuclear Power Plant', 'Villa del Dique'], color: 'from-lime-300/80 to-emerald-300/80', textColor: 'text-lime-800', image: 'https://cordobaturismo.gov.ar/wp-content/uploads/2018/09/VILLA-RUMIPAL-8-scaled-1.jpg' }
    ]
  },
  pt: {
    title: 'Rotas Cênicas',
    subtitle: 'Percursos inesquecíveis pelas paisagens de Córdoba',
    trayectoriaTitle: 'Trajetória',
    puntosTitle: 'Pontos de Interesse',
    routes: [
      { id: 1, title: 'Rota Cênica Cumbres de Achala', trayectoria: 'Falda del Cañete → Mina Clavero', puntosDeInteres: ['Parque Nacional Quebrada del Condorito', 'Mirante Santo Brochero', 'Caminho das Pontes Pênseis', 'Nascente do Rio Mina Clavero'], color: 'from-emerald-300/80 to-sky-300/80', textColor: 'text-emerald-800', image: 'https://quebradadelcondorito.com.ar/wp-content/uploads/2025/06/condor.jpg' },
      { id: 2, title: 'Rota Cênica Túneis e Vulcões', trayectoria: 'Taninga → San Carlos Minas', puntosDeInteres: ['Vulcões de Pocho', 'Caminho dos Túneis', 'Reserva Natural Chancaní', 'Parque Nacional Traslasierra'], color: 'from-sky-300/80 to-blue-300/80', textColor: 'text-sky-800', image: 'https://voydeviaje.lavoz.com.ar/resizer/9W58wGvGFFnG3xRARbBjql0nT28=/arc-anglerfish-arc2-prod-grupoclarin/public/GJ6GX5AMEJFIZKUHGXKCAJ335I.jpg' },
      { id: 3, title: 'Rota Cênica da Sierra Alta', trayectoria: 'Villa Carlos Paz → La Falda', puntosDeInteres: ['Tanti', 'Maciço Los Gigantes', 'Estância Jesuítica La Candelaria (Patrimônio UNESCO)'], color: 'from-blue-300/80 to-indigo-300/80', textColor: 'text-blue-800', image: 'https://resizer.glanacion.com/resizer/v2/valle-de-los-lisos-5WPJGBWHLVCWTGIRW7ZQ54SOMM.jpg?auth=df16490c4536cdc47aa165157f14dd9689f55d745d48a7cf458679f5254c5ec3&width=1920&height=1280&quality=70&smart=true' },
      { id: 4, title: 'Rota Cênica Caminho El Cuadrado', trayectoria: 'Río Ceballos → Valle Hermoso', puntosDeInteres: ['Reserva Hídrica Dique La Quebrada', 'La Estancita'], color: 'from-indigo-300/80 to-fuchsia-300/80', textColor: 'text-indigo-800', image: 'https://images.squarespace-cdn.com/content/v1/54174ec3e4b0294e676e8131/1541983465809-QN085IRWNDUUUMADQ9II/caminodelcuadrado-2.jpg' },
      { id: 5, title: 'Rota Cênica Caminhos de Ongamira', trayectoria: 'Estância Jesuítica Santa Catalina → Capilla del Monte', puntosDeInteres: ['Vale de Ongamira', 'Los Terrones', 'Cerro Uritorco', 'Estância Santa Catalina (Patrimônio UNESCO)'], color: 'from-fuchsia-300/80 to-rose-300/80', textColor: 'text-fuchsia-800', image: 'https://cordobaturismo.gov.ar/wp-content/uploads/2018/09/Ongamira-1-scaled-1.jpg' },
      { id: 6, title: 'Rota Cênica Caminho de Rios e Pinhais', trayectoria: 'Falda del Carmen → Los Reartes', puntosDeInteres: ['Observatório Astronômico Bosque Alegre', 'Potrero de Garay', 'Lago Los Molinos'], color: 'from-rose-300/80 to-amber-300/80', textColor: 'text-rose-800', image: 'https://img.evbuc.com/https%3A%2F%2Fcdn.evbuc.com%2Fimages%2F1018168263%2F2717712528481%2F1%2Foriginal.20250428-140343?w=1000&auto=format%2Ccompress&q=75&sharp=10&s=46300d55c5938fa331deac8745e68621' },
      { id: 7, title: 'Rota Cênica Calamuchita de Altura', trayectoria: 'Villa General Belgrano → Santa Rosa de Calamuchita', puntosDeInteres: ['Atos Pampa', 'Villa Berna', 'La Cumbrecita', 'Yacanto'], color: 'from-amber-300/80 to-lime-300/80', textColor: 'text-amber-800', image: 'https://infonegocios.info/images/resize/515073-1600x900.webp' },
      { id: 8, title: 'Rota Cênica Paisagens do Grande Lago', trayectoria: 'Amboy → Villa Rumipal', puntosDeInteres: ['Dique Reservatório de Río Tercero', 'Central Nuclear Río Tercero', 'Villa del Dique'], color: 'from-lime-300/80 to-emerald-300/80', textColor: 'text-lime-800', image: 'https://cordobaturismo.gov.ar/wp-content/uploads/2018/09/VILLA-RUMIPAL-8-scaled-1.jpg' }
    ]
  }
};

const ScenicRoutes = ({ language }) => {
  const [expanded, setExpanded] = useState(null);
  const t = scenicRoutesData[language];

  return (
    <section id="rutas-escenicas" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.routes.map((route) => (
            <motion.div
              key={route.id}
              layout
              initial={{ borderRadius: 12 }}
              className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border-t-4 border-gray-200`}
            >
              <div className="relative h-48 group">
                <img className="w-full h-full object-cover" alt={route.title} src={route.image} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="text-xl font-bold text-white tracking-wide">{route.title}</h3>
                </div>
                <div className={`absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b ${route.color}`}></div>
              </div>

              <div className="p-4 flex justify-between items-center cursor-pointer" onClick={() => setExpanded(expanded === route.id ? null : route.id)}>
                <span className={`flex items-center text-sm font-semibold ${route.textColor}`}>
                  <span className={`font-mono text-xs p-1 rounded-full bg-gray-100 mr-2 border`}>{route.id}</span>
                  DETALLES
                </span>
                <motion.div animate={{ rotate: expanded === route.id ? 180 : 0 }}>
                  <ChevronDown className={`w-6 h-6 transition-colors ${route.textColor}`} />
                </motion.div>
              </div>

              <AnimatePresence>
                {expanded === route.id && (
                  <motion.section
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">{t.trayectoriaTitle}</h4>
                        <div className="bg-gray-50 p-3 rounded-lg flex items-center text-gray-600 font-medium">
                          {route.trayectoria}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">{t.puntosTitle}</h4>
                        <ul className="space-y-2">
                          {route.puntosDeInteres.map((point, i) => (
                            <li key={i} className="flex items-center text-gray-600">
                              <MapPin className={`w-4 h-4 mr-2 flex-shrink-0 ${route.textColor}`} />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.section>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScenicRoutes;