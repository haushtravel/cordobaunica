import React from 'react';
import { motion } from 'framer-motion';
import { Plane, ArrowRight, Car, Check, Gift, Map, Tag, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const StopOver = ({ language = 'es' }) => {
  const translations = {
    es: {
      title: 'Córdoba Stop Over',
      subtitle: 'Tu puerta de entrada a Argentina tiene premio.',
      main_text: 'Elige Córdoba como tu punto de ingreso a Argentina y disfruta de beneficios exclusivos diseñados para hacer tu estancia inolvidable.',
      cta_button: 'Ver todos los beneficios',
      highlights: {
        city_tour: 'City Tour por la Ciudad de Córdoba',
        transfer: 'Traslado desde el Aeropuerto a la ciudad',
        discount: '10% Off en servicios seleccionados',
        free_badge: 'GRATUITO'
      },
      modal: {
        title: 'Beneficios Exclusivos',
        intro: 'Córdoba es un destino perfecto para hacer una parada de valor que permita conectar los destinos más espectaculares de Argentina.',
        body: 'Aprovecha los horarios de los vuelos entrantes con inteligencia y sumate a vivir una experiencia de entrada a Argentina memorable.',
        benefits: [
          'Organicemos juntos el resto de nuestro país.',
          'City Tour de Regalo.',
          'Traslado gratuito desde/hasta tu hotel en la Ciudad de Córdoba.',
          'Una botella de buen vino de Córdoba de cortesía por habitación.',
          'Bonificamos el 10% de todos los servicios que tomes en Córdoba.'
        ],
        closing: 'Hagamos juntos un Stop Over donde te quieras quedar más tiempo.'
      }
    },
    pt: {
      title: 'Córdoba Stop Over',
      subtitle: 'Sua porta de entrada para a Argentina tem um prêmio.',
      main_text: 'Escolha Córdoba como seu ponto de entrada na Argentina e desfrute de benefícios exclusivos projetados para tornar sua estadia inesquecível.',
      cta_button: 'Ver todos os benefícios',
      highlights: {
        city_tour: 'City Tour pela Cidade de Córdoba',
        transfer: 'Transfer do Aeroporto para a cidade',
        discount: '10% Off em serviços selecionados',
        free_badge: 'GRATUITO'
      },
      modal: {
        title: 'Benefícios Exclusivos',
        intro: 'Escolha Córdoba como seu ponto de entrada na Argentina e obtenha um desconto exclusivo em todos os serviços participantes.',
        body: '',
        benefits: [
           'Organizamos juntos o resto do nosso país.',
           'City Tour de Presente.',
           'Traslado gratuito desde/até seu hotel na Cidade de Córdoba.',
           'Uma garrafa de bom vinho de Córdoba como cortesia por quarto.',
           'Bonificamos 10% de todos os serviços que você utilizar em Córdoba.'
        ],
        closing: ''
      }
    },
    en: {
      title: 'Córdoba Stop Over',
      subtitle: 'Your gateway to Argentina comes with a reward.',
      main_text: 'Choose Córdoba as your entry point to Argentina and enjoy exclusive benefits designed to make your stay unforgettable.',
      cta_button: 'See all benefits',
      highlights: {
        city_tour: 'City Tour of Córdoba City',
        transfer: 'Transfer from Airport to the city',
        discount: '10% Off on selected services',
        free_badge: 'FREE'
      },
      modal: {
        title: 'Exclusive Benefits',
        intro: 'Choose Córdoba as your entry point to Argentina and get an exclusive discount on all participating services.',
        body: '',
        benefits: [
           'Let\'s organize the rest of our country together.',
           'Free Gift City Tour.',
           'Free transfer from/to your hotel in Córdoba City.',
           'A complimentary bottle of good Córdoba wine per room.',
           'We discount 10% of all services you take in Córdoba.'
        ],
        closing: ''
      }
    }
  };

  const t = translations[language] || translations['es'];

  const benefits = [
    {
      icon: <Map className="w-6 h-6 text-white" />,
      text: t.highlights.city_tour,
      isFree: true,
      delay: 0.1
    },
    {
      icon: <Car className="w-6 h-6 text-white" />,
      text: t.highlights.transfer,
      isFree: true,
      delay: 0.2
    },
    {
      icon: <Tag className="w-5 h-5 text-emerald-300" />,
      text: t.highlights.discount,
      isFree: false,
      delay: 0.3
    }
  ];

  return (
    <section id="stopover" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2.5rem] bg-gray-900 overflow-hidden shadow-2xl"
        >
          {/* Background Image & Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover opacity-30 scale-105" 
              alt="Cordoba city lights at night" 
              src="https://images.unsplash.com/photo-1672690084227-9e7f87410e34" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-900/95 to-gray-900/50"></div>
          </div>

          <div className="relative z-10 grid lg:grid-cols-12 gap-12 p-10 lg:p-16 items-center">
            
            {/* Content Column */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div className="flex items-center gap-2 text-emerald-400 font-bold tracking-widest uppercase text-sm">
                <Plane className="w-5 h-5" />
                <span>{t.title}</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                {t.subtitle}
              </h2>
              
              <p className="text-gray-300 text-xl leading-relaxed max-w-xl font-light">
                {t.main_text}
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="w-fit bg-emerald-500 hover:bg-emerald-600 text-white text-lg font-semibold px-8 py-7 rounded-full shadow-xl shadow-emerald-500/20 group transition-all duration-300 hover:scale-105 mt-4">
                    {t.cta_button}
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-950 border border-gray-800 text-white max-w-2xl shadow-2xl">
                  <DialogHeader className="space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-emerald-500/10 rounded-lg">
                        <Gift className="w-6 h-6 text-emerald-400" />
                      </div>
                      <DialogTitle className="text-2xl font-bold text-white">{t.modal.title}</DialogTitle>
                    </div>
                    
                    <div className="space-y-6">
                      <DialogDescription className="text-emerald-100/90 text-lg font-medium leading-relaxed border-l-4 border-emerald-500 pl-4">
                        {t.modal.intro}
                      </DialogDescription>
                      
                      {t.modal.body && (
                        <p className="text-gray-300 leading-relaxed">
                          {t.modal.body}
                        </p>
                      )}

                      {t.modal.benefits && t.modal.benefits.length > 0 && (
                        <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800">
                          <ul className="space-y-4">
                            {t.modal.benefits.map((benefit, index) => (
                              <li key={index} className="flex items-start gap-3">
                                <div className="mt-1 p-0.5 bg-emerald-500 rounded-full shrink-0">
                                  <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                                </div>
                                <span className="text-gray-200">{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {t.modal.closing && (
                        <p className="text-emerald-400 font-medium text-center italic pt-2">
                          "{t.modal.closing}"
                        </p>
                      )}
                    </div>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            </div>

            {/* Benefits Prominent List Column */}
            <div className="lg:col-span-5 w-full flex flex-col gap-5">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: benefit.delay }}
                  className={`group relative overflow-hidden rounded-2xl transition-all duration-300 ${
                    benefit.isFree 
                      ? 'bg-gradient-to-br from-emerald-900/80 to-emerald-950/80 border border-emerald-500/50 hover:border-emerald-400 shadow-lg shadow-emerald-900/20 scale-[1.02]' 
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-5 p-5">
                    <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center transition-colors shadow-inner ${
                        benefit.isFree ? 'bg-emerald-600 text-white shadow-emerald-700/50' : 'bg-gray-800 text-gray-300'
                    }`}>
                      {benefit.icon}
                    </div>
                    <div className="flex flex-col">
                        {benefit.isFree && (
                             <span className="inline-block text-xs font-black text-emerald-400 uppercase tracking-widest mb-1">
                                {t.highlights.free_badge}
                             </span>
                        )}
                        <span className={`font-bold text-lg leading-tight ${benefit.isFree ? 'text-white' : 'text-gray-300'}`}>
                            {benefit.text}
                        </span>
                    </div>
                    {benefit.isFree && (
                        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
                        </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StopOver;