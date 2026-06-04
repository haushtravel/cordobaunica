import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Star, PartyPopper } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';

const Hero = ({ language }) => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const translations = {
    es: {
      tagline: 'La combinación perfecta de',
      nature: 'Naturaleza',
      culture: 'Cultura',
      history: 'Historia',
      subtitle: 'Descubre la provincia que lo tiene todo',
      explore: 'Explorar',
      newsletter_placeholder: 'Tu email para recibir novedades...',
      newsletter_button: 'Suscribirse',
      toast_title: '¡Gracias por suscribirte!',
      toast_description: 'Comienza a soñar con Córdoba.',
      badge_line1: 'SOCIOS ESTRATÉGICOS',
      badge_line2: 'DE TU AGENCIA EN CÓRDOBA',
    },
    pt: {
      tagline: 'A combinação perfecta de',
      nature: 'Natureza',
      culture: 'Cultura',
      history: 'História',
      subtitle: 'Descubra a província que tem tudo',
      explore: 'Explorar',
      newsletter_placeholder: 'Seu email para receber novidades...',
      newsletter_button: 'Inscrever-se',
      toast_title: 'Obrigado por se inscrever!',
      toast_description: 'Comece a sonhar com Córdoba.',
      badge_line1: 'PARCEIROS ESTRATÉGICOS',
      badge_line2: 'DA SUA AGÊNCIA EM CÓRDOBA',
    },
    en: {
      tagline: 'The perfect combination of',
      nature: 'Nature',
      culture: 'Culture',
      history: 'History',
      subtitle: 'Discover the province that has it all',
      explore: 'Explore',
      newsletter_placeholder: 'Your email for news & offers...',
      newsletter_button: 'Subscribe',
      toast_title: 'Thanks for subscribing!',
      toast_description: "Start dreaming of Córdoba.",
      badge_line1: 'STRATEGIC PARTNERS',
      badge_line2: 'OF YOUR AGENCY IN CÓRDOBA',
    }
  };

  const t = translations[language];

  const scrollToRegions = () => {
    const element = document.getElementById('regions');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubscription = (e) => {
    e.preventDefault();
    if (email) {
      console.log('Subscribing email:', email);
      toast({
        title: <div className="flex items-center gap-3">
            <PartyPopper className="h-6 w-6 text-yellow-400" />
            <span className="text-lg font-bold">{t.toast_title}</span>
          </div>,
        description: <p className="text-base mt-2">{t.toast_description}</p>,
        className: cn(
          'bg-emerald-600 border-emerald-700 text-white font-semibold',
          'py-6 px-8 rounded-xl shadow-2xl'
        ),
        duration: 5000,
      });
      setEmail('');
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-start md:items-center justify-center overflow-hidden pt-28 md:pt-32">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover"
          alt="Córdoba landscape with mountains and nature"
          src="https://services.meteored.com/img/article/senderismo-por-las-sierras-de-cordoba-ideal-para-los-amantes-de-la-aventura-y-el-relax-1739622404978_1280.jpg" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-white/90 text-lg md:text-xl font-light tracking-wide mb-4">
            {t.tagline}
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 tracking-tight">
            {t.nature}
            <span className="block font-semibold">{t.culture}</span>
            <span className="block font-light italic">{t.history}</span>
          </h1>
          <p className="text-white/80 text-xl md:text-2xl font-light tracking-wide mb-8">
            {t.subtitle}
          </p>
        </motion.div>
        
        <motion.form
            onSubmit={handleSubscription}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-2 max-w-md mx-auto mb-12"
        >
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.newsletter_placeholder}
                className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 px-5 py-3 rounded-md border border-white/20 focus:ring-2 focus:ring-emerald-400 focus:outline-none transition-all duration-300"
                required
            />
            <button
                type="submit"
                className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 text-white font-medium px-5 py-3 rounded-md hover:bg-emerald-700 transition-colors duration-300"
            >
                {t.newsletter_button}
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
        </motion.form>


        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={scrollToRegions}
          className="inline-flex items-center space-x-2 text-white hover:text-emerald-400 transition-colors"
        >
          <span className="text-sm font-light tracking-wider uppercase">{t.explore}</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;