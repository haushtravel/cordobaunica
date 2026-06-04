import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Star, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const allEvents = {
  es: {
    'Enero': [
      { name: 'Festival de Doma y Folklore', location: 'Jesús María', date: 'Segunda semana', featured: true },
      { name: 'Festival Nacional de Folklore de Cosquín', location: 'Cosquín', date: '24 de enero al 1 de febrero de 2026', featured: true },
    ],
    'Febrero': [
      { name: 'Cosquín Rock', location: 'Santa María de Punilla', date: 'Mediados de mes', featured: true },
      { name: 'Encuentro de Colectividades', location: 'Alta Gracia', date: 'Principios de mes' },
      { name: 'Carnavales Cordobeses', location: 'Ciudad de Córdoba', date: 'Fines de mes' },
    ],
    'Marzo': [
      { name: 'Fiesta Nacional del Queso', location: 'Tanti', date: 'Primera semana' },
      { name: 'Vendimia en Córdoba', location: 'Colonia Caroya', date: 'Mediados de mes' },
    ],
    'Abril': [
      { name: 'Semana Santa en las Sierras', location: 'Toda la provincia', date: 'Según calendario' },
    ],
    'Julio': [
      { name: 'Fiesta Nacional del Chocolate Alpino', location: 'Villa General Belgrano', date: 'Vacaciones de invierno', featured: true },
    ],
    'Agosto': [
        { name: 'Rally de Argentina', location: 'Villa Carlos Paz', date: 'Fines de mes' },
    ],
    'Septiembre': [
      { name: 'Fiesta Nacional del Alfajor', location: 'La Falda', date: 'Mediados de mes' },
    ],
    'Octubre': [
      { name: 'Oktoberfest Argentina', location: 'Villa General Belgrano', date: 'Dos fines de semana', featured: true },
    ],
    'Noviembre': [
        { name: 'Fiesta Nacional del Salame', location: 'Colonia Caroya', date: 'Primera quincena', featured: true },
    ],
    'Diciembre': [
      { name: 'Navidad en las Sierras', location: 'Varios pueblos', date: 'Segunda quincena' },
      { name: 'Apertura de temporada de verano', location: 'Villa Carlos Paz', date: 'Mediados de mes' },
    ],
  },
  pt: {
    'Janeiro': [
      { name: 'Festival de Doma e Folclore', location: 'Jesús María', date: 'Segunda semana', featured: true },
       { name: 'Festival Nacional de Folclore de Cosquín', location: 'Cosquín', date: '24 de janeiro a 1 de fevereiro de 2026', featured: true },
    ],
    'Fevereiro': [
      { name: 'Cosquín Rock', location: 'Santa María de Punilla', date: 'Meio do mês', featured: true },
       { name: 'Encontro de Coletividades', location: 'Alta Gracia', date: 'Início do mês' },
    ],
    'Julho': [
      { name: 'Festa Nacional do Chocolate Alpino', location: 'Villa General Belgrano', date: 'Férias de inverno', featured: true },
    ],
    'Outubro': [
      { name: 'Oktoberfest Argentina', location: 'Villa General Belgrano', date: 'Dois fins de semana', featured: true },
    ],
    'Novembro': [
        { name: 'Festa Nacional do Salame', location: 'Colonia Caroya', date: 'Primeira quinzena', featured: true },
    ],
  },
  en: {
    'January': [
      { name: 'Rodeo and Folklore Festival', location: 'Jesús María', date: 'Second week', featured: true },
      { name: 'National Folklore Festival of Cosquín', location: 'Cosquín', date: 'Jan 24 to Feb 1, 2026', featured: true },
    ],
    'February': [
      { name: 'Cosquín Rock', location: 'Santa María de Punilla', date: 'Mid-month', featured: true },
      { name: 'Communities Gathering', location: 'Alta Gracia', date: 'Early month' },
    ],
    'July': [
      { name: 'National Alpine Chocolate Festival', location: 'Villa General Belgrano', date: 'Winter holidays', featured: true },
    ],
    'October': [
      { name: 'Oktoberfest Argentina', location: 'Villa General Belgrano', date: 'Two weekends', featured: true },
    ],
    'November': [
      { name: 'National Salami Festival', location: 'Colonia Caroya', date: 'First half', featured: true },
    ],
  }
};

const Events = ({ language = 'es' }) => {
  const translations = {
    es: {
      title: 'Eventos que dan valor a tu viaje',
      featuredTitle: 'Eventos Destacados',
      monthSelector: 'Seleccioná un mes',
      allMonths: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
      noEvents: 'No hay eventos programados para este mes.',
    },
    pt: {
      title: 'Eventos que agregam valor à sua viagem',
      featuredTitle: 'Eventos em Destaque',
      monthSelector: 'Selecione um mês',
      allMonths: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
      noEvents: 'Não há eventos programados para este mês.',
    },
    en: {
      title: 'Events That Add Value to Your Trip',
      featuredTitle: 'Featured Events',
      monthSelector: 'Select a month',
      allMonths: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      noEvents: 'No events scheduled for this month.',
    }
  };

  const t = translations[language] || translations['es'];
  const currentMonthIndex = new Date('2025-11-16').getMonth();
  const [selectedMonth, setSelectedMonth] = useState(t.allMonths[currentMonthIndex]);

  const eventsByLang = allEvents[language] || allEvents['es'];

  const featuredEvents = useMemo(() =>
    Object.values(eventsByLang).flat().filter(event => event.featured),
    [eventsByLang]
  );

  const selectedMonthEvents = eventsByLang[selectedMonth] || [];

  return (
    <section id="events" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4 tracking-tight">
            {t.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-medium text-gray-800 mb-6 flex items-center justify-center gap-3">
            <Star className="w-6 h-6 text-amber-500" />
            {t.featuredTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-5 rounded-lg shadow-md border border-amber-200/50 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start justify-between">
                  <h4 className="font-semibold text-lg text-gray-900 mb-2">{event.name}</h4>
                  <Star className="w-5 h-5 text-amber-400 fill-current flex-shrink-0" />
                </div>
                <div className="text-sm text-gray-600 space-y-2 font-light">
                  <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-600" /> {event.location}</p>
                  <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-emerald-600" /> {event.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
            <h3 className="text-2xl font-medium text-gray-800 mb-4 sm:mb-0">{selectedMonth}</h3>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full sm:w-auto">
                  {t.monthSelector}
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="max-h-60 overflow-y-auto">
                {t.allMonths.map(month => (
                  <DropdownMenuItem key={month} onSelect={() => setSelectedMonth(month)}>
                    {month}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="divide-y divide-gray-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMonth}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {selectedMonthEvents.length > 0 ? (
                  selectedMonthEvents.map((event, index) => (
                    <div key={index} className="py-4 flex items-center justify-between hover:bg-gray-50/50 rounded-md px-2 -mx-2">
                      <div>
                        <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                          {event.name}
                          {event.featured && <Star className="w-4 h-4 text-amber-400 fill-current" />}
                        </h4>
                        <p className="text-sm text-gray-500 font-light">{event.location}</p>
                      </div>
                      <div className="text-sm text-gray-600 font-light text-right">
                        {event.date}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-8 font-light">{t.noEvents}</p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;