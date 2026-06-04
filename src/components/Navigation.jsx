import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';

const Navigation = ({ language, setLanguage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const translations = {
    es: {
      nav_links: {
        plan: 'Armá tu Córdoba',
        stopover: 'Córdoba Stop Over',
        wine: 'Caminos del Vino',
        golf: 'Golf',
        brochero: 'Ruta Brocheriana',
        routes: 'Rutas Escénicas',
        casinos: 'Casinos',
        plan_now: 'Planifica Ya!',
      },
      language_name: 'Español'
    },
    pt: {
      nav_links: {
        plan: 'Monte sua Córdoba',
        stopover: 'Córdoba Stop Over',
        wine: 'Caminhos do Vinho',
        golf: 'Golfe',
        brochero: 'Rota Brocheriana',
        routes: 'Rotas Cênicas',
        casinos: 'Cassinos',
        plan_now: 'Planeje Agora!',
      },
      language_name: 'Português'
    },
    en: {
      nav_links: {
        plan: 'Build Your Córdoba',
        stopover: 'Córdoba Stop Over',
        wine: 'Wine Roads',
        golf: 'Golf',
        brochero: 'Brochero Route',
        routes: 'Scenic Routes',
        casinos: 'Casinos',
        plan_now: 'Plan Now!',
      },
      language_name: 'English'
    }
  };

  const t = translations[language];

  const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav_links.plan, href: '#arma-cordoba' },
    { name: t.nav_links.stopover, href: '#stopover' },
    { name: t.nav_links.wine, href: '#wine-routes' },
    { name: t.nav_links.golf, href: '#golf' },
    { name: t.nav_links.brochero, href: '#brochero-route' },
    { name: t.nav_links.routes, href: '#rutas-escenicas' },
    { name: t.nav_links.casinos, href: '#casinos' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <a href="#" className="text-white text-2xl font-bold">
                Córdoba<span className="font-light">Única</span>
              </a>
            </div>
            <div className="hidden md:flex items-center space-x-4"> {/* Reduced space-x from 6 to 4 */}
              {navLinks.map(link => (
                <a key={link.name} href={link.href} className="text-white/80 hover:text-white transition-colors duration-200 text-xs font-medium tracking-wider uppercase"> {/* Changed text-sm to text-xs */}
                  {link.name}
                </a>
              ))}
               <a
                href="https://planificadorycatalogo.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-center px-3 py-1.5 text-xs font-medium text-white uppercase tracking-wider bg-emerald-600 rounded-md overflow-hidden group" // Changed px-4 py-2 text-sm to px-3 py-1.5 text-xs
              >
                <span className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="absolute inset-0 animate-shine bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] bg-[length:200%_100%]"></span>
                <span className="relative">{t.nav_links.plan_now}</span>
              </a>
              {/* Language Selector Desktop */}
              <div className="relative group">
                <button className="flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-200 text-xs font-medium"> {/* Changed text-sm to text-xs */}
                  <Globe size={16} /> {/* Reduced icon size from 18 to 16 */}
                  <ChevronDown size={14} /> {/* Reduced icon size from 16 to 14 */}
                </button>
                <div className="absolute right-0 mt-2 w-40 bg-black/80 backdrop-blur-lg rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
                  <div className="py-1">
                    {languages.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => setLanguage(lang.code)}
                        className={`w-full text-left flex items-center gap-3 px-4 py-2 text-sm ${language === lang.code ? 'text-emerald-400' : 'text-white/80'} hover:bg-white/10`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        {lang.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsOpen(!isOpen)} className="text-white">
                <Menu size={28} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg md:hidden"
          >
            <div className="flex justify-end p-5">
              <button onClick={() => setIsOpen(false)} className="text-white">
                <X size={30} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center h-full -mt-16 space-y-6"> {/* Reduced space-y from 8 to 6 */}
              {navLinks.map(link => (
                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-white text-xl font-light tracking-wider"> {/* Changed text-2xl to text-xl */}
                  {link.name}
                </a>
              ))}
              <a
                href="https://planificadorycatalogo.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="relative inline-flex items-center justify-center px-5 py-2.5 text-xl font-semibold text-white uppercase tracking-wider bg-emerald-600 rounded-lg overflow-hidden group" // Changed px-6 py-3 text-2xl to px-5 py-2.5 text-xl
              >
                <span className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="absolute inset-0 animate-shine bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] bg-[length:200%_100%]"></span>
                <span className="relative">{t.nav_links.plan_now}</span>
              </a>
              <div className="pt-8">
                <p className="text-white/60 mb-4 text-sm uppercase tracking-widest">Idioma</p>
                <div className="flex gap-6">
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsOpen(false);
                      }}
                      className={`text-3xl transition-transform duration-200 ${language !== lang.code ? 'opacity-50 scale-90' : 'scale-110'}`}
                    >
                      {lang.flag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;