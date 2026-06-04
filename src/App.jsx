import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Activities from '@/components/Activities';
import ScenicRoutes from '@/components/ScenicRoutes';
import GastronomicRoutes from '@/components/GastronomicRoutes';
import Events from '@/components/Events';
import Regions from '@/components/Regions';
import Heritage from '@/components/Heritage';
import MICEWellness from '@/components/MICEWellness';
import ArmaTuPropiaCordoba from '@/components/ArmaTuPropiaCordoba';
import StopOver from '@/components/StopOver';
import CallToAction from '@/components/CallToAction';
import BrocheroRoute from '@/components/BrocheroRoute';
import WineRoutes from '@/components/WineRoutes';
import Casinos from '@/components/Casinos';
import Golf from '@/components/Golf';
import UsefulMaps from '@/components/UsefulMaps';
import Footer from '@/components/Footer';

function App() {
  const [language, setLanguage] = useState('es');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const helmetTranslations = {
    es: {
      title: 'Córdoba Única',
      description: 'Descubrí Córdoba: Naturaleza, Historia, Viñedos y la mejor Gastronomia. Lo tenemos todo.'
    },
    pt: {
      title: 'Córdoba Única',
      description: 'Descubra Córdoba: Natureza, História, Vinhedos e a melhor Gastronomia. Temos tudo.'
    },
    en: {
      title: 'Córdoba Única',
      description: 'Discover Córdoba: Nature, History, Vineyards and the best Gastronomy. We have it all.'
    }
  };
  const t = helmetTranslations[language];

  return (
    <>
      <Helmet>
        <html lang={language} />
        <title>{t.title}</title>
        <meta name="description" content={t.description} />
        <meta property="og:title" content={t.title} />
        <meta property="og:description" content={t.description} />
        <meta property="og:image" content="https://services.meteored.com/img/article/senderismo-por-las-sierras-de-cordoba-ideal-para-los-amantes-de-la-aventura-y-el-relax-1739622404978_1280.jpg" />
        <meta property="og:type" content="website" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Helmet>
      <div className="min-h-screen bg-gray-50 text-gray-800">
        <Navigation language={language} setLanguage={setLanguage} />
        <main>
          <Hero language={language} />
          <ArmaTuPropiaCordoba language={language} />
          <StopOver language={language} />
          <WineRoutes language={language} />
          <Golf language={language} />
          <BrocheroRoute language={language} />
          <ScenicRoutes language={language} />
          <Activities language={language} />
          <GastronomicRoutes language={language} />
          <Events language={language} />
          <Regions language={language} />
          <Heritage language={language} />
          <Casinos language={language} />
          <MICEWellness language={language} />
          <CallToAction language={language} />
          <UsefulMaps language={language} />
        </main>
        <Footer language={language} />
        <Toaster />
      </div>
    </>
  );
}

export default App;