import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Check, Calendar, MapPin, MessageCircle, Link as LinkIcon, Heart, Leaf } from 'lucide-react'; // Added Heart and Leaf
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const ArmaTuPropiaCordoba = ({ language = 'es' }) => {
  
  const translations = {
    es: {
      title: 'Armá tu Propia Córdoba',
      subtitle: 'Diseñamos experiencias únicas para que descubras la esencia de Córdoba a tu manera.',
      whatsappButton: 'Consultar por WhatsApp',
      viewDocumentButton: 'Ver Documento',
      experiences: [
        {
          id: 'fin-de-ano',
          title: 'Fin de Año en Villa Carlos Paz',
          duration: '4 Días / 3 Noches',
          price: 'USD 360.-',
          description: 'Recibí el año nuevo en el corazón de las sierras. Incluye traslados, 3 noches en hotel con vistas panorámicas, media pensión, una cena de fin de año inolvidable y acceso al vibrante casino local.',
          img: 'https://srt-assets.tadevel-cdn.com/63a5d6d85e63c2e79c9be04d/720.jpeg',
          alt: 'Fiesta de Fin de Año con fuegos artificiales en Villa Carlos Paz',
          modalType: 'image',
          modalImage: 'https://horizons-cdn.hostinger.com/e605b74a-e82f-410e-8c33-9a97eb037b9b/0364da2abe89729448b041fc9015d2d6.png'
        },
        {
          id: 'la-cantina',
          title: 'La Cantina Wine Experience',
          duration: 'Medio Día',
          price: 'Consultanos!',
          description: 'Un viaje sensorial a los viñedos del S.XVI en dos versiones: Urbana, en la ciudad, o En Viña, en Colonia Caroya. Descubrí los secretos de la primera región vitivinícola de Argentina.',
          img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzP33-KZ5uSEaAwHjInDqHAWnu8LBel54Skw&s',
          alt: 'Copa de vino tinto con viñedos al fondo, representando la Cantina Wine Experience',
          modalType: 'details',
          details: {
            fullDescription: 'Sumergite en la historia viva del vino cordobés. Esta experiencia te lleva a través de los sabores y aromas que definen nuestra tierra. Nuestro sommelier te sorprenderá con una selección inesperada, guiándote a través de preguntas para descubrir tus preferencias. Incluye maridaje con una tradicional picada para acompañar la degustación en copas de Cristal de Bohemia. Además, podrás jugar a ser bodeguero por un día y crear tu propio blend.',
            options: [
              { name: 'Urbana', desc: 'Cata exclusiva en una cava histórica de la Ciudad de Córdoba.' },
              { name: 'En Viña', desc: 'Visita a bodega boutique con recorrido por viñedos. El traslado está incluido.' }
            ],
            includes: [
              'Degustación de 4 vinos premium',
              'Guía sommelier especializado',
              'Traslados (en Urbana opcional, en En Viña incluido)'
            ]
          }
        },
        {
          id: 'asado',
          title: 'Asado Tradicional: Workshop Inmersivo',
          duration: 'Medio Día',
          price: 'Consultanos!',
          description: 'Aprendé todos los secretos del fuego con la ganadora del 1er premio del Campeonato Federal de Asado 2025. Una clase magistral para vivir el ritual que nos define como argentinos.',
          img: 'https://i.ytimg.com/vi/2h8npQGl0lk/maxresdefault.jpg',
          alt: 'Maestra asadora preparando un asado tradicional argentino',
          modalType: 'details',
          details: {
            fullDescription: `Prepárate para una inmersión total en el ritual más sagrado de Argentina: el asado. Esta experiencia va más allá de una simple comida; es una clase magistral donde la pasión por el fuego y la carne se unen.
            Aprenderás todos los secretos para dominar las brasas, desde la selección de la leña hasta los puntos de cocción perfectos para cada corte, y la preparación del chimichurri ideal.
            De la mano de la ganadora del 1er premio del Campeonato Federal de Asado 2025, no solo degustarás los sabores más auténticos, sino que también vivirás el espíritu de nuestra tradición.`,
            includes: [
              'Traslado desde tu alojamiento (opcional)',
              'Workshop interactivo de encendido de fuego, técnicas de cocción y secretos del chimichurri.',
              'Comida y bebida: degustación de cortes de carne premium y Vino de Córdoba durante la experiencia.',
              'Servicio privado con atención personalizada.'
            ]
          }
        },
        {
          id: 'cabalgata',
          title: 'Cabalgata Brocheriana',
          duration: '6 Días / 5 Noches',
          price: 'Consultanos!',
          description: 'Recreá el legendario camino del Santo Cura Brochero. Una peregrinación a caballo por paisajes imponentes, conectando con la historia, la fe y la cultura gaucha en su máxima expresión.',
          img: 'https://fotos.perfil.com/2025/03/07/trim/1280/720/cabalgata-brocheriana-1980261.jpg',
          alt: 'Jinetes a caballo cruzando un paisaje montañoso en la Cabalgata Brocheriana',
          modalType: 'details',
          details: {
            fullDescription: 'Una travesía épica cruzando las Altas Cumbres, siguiendo los pasos del Santo José Gabriel Brochero. Una experiencia de conexión profunda con la naturaleza y la fe.',
            program: [
              'Día 1: Recepción y charla técnica. Cena de bienvenida.',
              'Día 2: Inicio del cruce. Noche en puesto de montaña.',
              'Día 3: Travesía por pampas de altura. Avistaje de cóndores.',
              'Día 4: Descenso hacia el Valle de Traslasierra.',
              'Día 5: Llegada a Villa Cura Brochero. Misa y celebración.',
              'Día 6: Desayuno y despedida.'
            ],
            includes: [
              'Caballos equipados y mansos',
              'Guías habilitados y baqueanos',
              'Seguro de accidentes personales',
              'Todas las comidas (asado, comida criolla)',
              'Alojamiento en refugios de montaña y posadas'
            ]
          }
        },
        {
          id: 'nutricion',
          title: 'EXPERIÊNCIAS VITAIS', 
          duration: 'Fin de Semana',
          price: 'Consultanos!',
          description: 'Una pausa para reconectar en un entorno natural. Este retiro de bienestar combina yoga, meditación, talleres de alimentación consciente y terapias holísticas para nutrir cuerpo, mente y alma.',
          img: 'https://static.excelenciasgourmet.com/cdn/ff/b-jaroNkllZyMIbhu01ZL49nuDUYeONPkqK68blvp2g/1721683343/public/2020-04/germinados-alimentos_0.jpg',
          alt: 'Mesa con alimentos saludables y orgánicos en un retiro de bienestar',
          modalType: 'details',
          details: {
            fullDescription: 'Desconectar para reconectar. Un fin de semana diseñado para limpiar el cuerpo y la mente en un entorno serrano de paz absoluta.',
            includes: [
              { icon: <Heart className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Alojamiento 3 o 4 noches en posada serrana' },
              { icon: <Leaf className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Pensión completa (alimentación consciente y orgánica)' },
              { icon: <Check className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Yoga y Armonizacion - Análisis de Dosha' },
              { icon: <Leaf className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Taller de Nutricion Vital y Micro Huertas Organicas' },
              { icon: <Check className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Caminatas conscientes por senderos nativos' }
            ]
          },
          externalLink: 'https://drive.google.com/file/d/1_1liPZEfhBthSgsJSDJw-ph9cxHonuq3/view?usp=sharing' 
        },
        {
          id: 'casinos',
          title: 'Casinos: La Gira Definitiva',
          duration: 'Noche Completa',
          price: 'Consultanos!',
          description: 'Viví una noche de glamour y adrenalina con nuestro tour VIP por los casinos más exclusivos de Córdoba. Incluye traslados privados, cócteles de bienvenida y acceso a las mejores mesas de juego.',
          img: 'https://www.carlospazvivo.com/wp-content/uploads//2021/07/casino_carlos_paz-1280x720-1.jpg',
          alt: 'Exterior moderno de un casino iluminado de noche',
          modalType: 'details',
          details: {
            fullDescription: 'La noche cordobesa se viste de gala. Disfrutá de un recorrido exclusivo por las salas de juego más importantes, con atención preferencial.',
            includes: [
              'Traslado privado ida y vuelta desde tu hotel',
              'Copa de bienvenida en cada parada',
              'Cena show (opcional)',
              'Fichas de cortesía para jugar',
              'Acceso VIP a sectores exclusivos'
            ]
          }
        }
      ],
      button: 'Ver Experiencia',
      catalogButton: 'Consultá el Catálogo completo Aquí'
    },
    pt: {
      title: 'Monte sua Própria Córdoba',
      subtitle: 'Criamos experiências únicas para você descobrir a essência de Córdoba do seu jeito.',
      whatsappButton: 'Consultar no WhatsApp',
      viewDocumentButton: 'Ver Documento',
      experiences: [
        {
          id: 'fin-de-ano',
          title: 'Réveillon em Villa Carlos Paz',
          duration: '4 Dias / 3 Noites',
          price: 'USD 360.-',
          description: 'Receba o ano novo no coração das serras. Inclui traslados, 3 noites em hotel com vistas panorâmicas, meia pensão, um jantar de Réveillon inesquecível e acesso ao vibrante cassino local.',
          img: 'https://srt-assets.tadevel-cdn.com/63a5d6d85e63c2e79c9be04d/720.jpeg',
          alt: 'Festa de Réveillon com fogos de artifício em Villa Carlos Paz',
          modalType: 'image',
          modalImage: 'https://horizons-cdn.hostinger.com/e605b74a-e82f-410e-8c33-9a97eb037b9b/0364da2abe89729448b041fc9015d2d6.png'
        },
        {
          id: 'la-cantina',
          title: 'La Cantina Wine Experience',
          duration: 'Meio Dia',
          price: 'Consulte-nos!',
          description: 'Uma viagem sensorial aos vinhedos do século XVI em duas versões: Urbana, na cidade, ou En Viña, em Colonia Caroya. Descubra os segredos da primeira região vinícola da Argentina.',
          img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzP33-KZ5uSEaAwHjInDqHAWnu8LBel54Skw&s',
          alt: 'Taça de vinho tinto com vinhedos ao fundo, representando a Cantina Wine Experience',
          modalType: 'details',
          details: {
            fullDescription: 'Mergulhe na história viva do vinho de Córdoba. Esta experiência leva você através dos sabores e aromas que definem nossa terra. Nosso sommelier o surpreenderá com uma seleção inesperada, guiando-o através de perguntas para descobrir suas preferências. Inclui harmonização com uma tradicional tábua de frios para acompanhar a degustação em taças de Cristal da Boêmia. Além disso, você poderá brincar de ser enólogo por um dia e criar seu próprio blend.',
            options: [
              { name: 'Urbana', desc: 'Degustação exclusiva em uma adega histórica da Cidade de Córdoba.' },
              { name: 'En Viña', desc: 'Visita a vinícola boutique com passeio pelos vinhedos. O traslado está incluído.' }
            ],
            includes: [
              'Degustação de 4 vinhos premium',
              'Guia sommelier especializado',
              'Traslados (na Urbana opcional, na En Viña incluído)'
            ]
          }
        },
        {
          id: 'asado',
          title: 'Churrasco Tradicional: Workshop Imersivo',
          duration: 'Meio Dia',
          price: 'Consulte-nos!',
          description: 'Aprenda todos os segredos do fogo com a vencedora do 1º prêmio do Campeonato Federal de Churrasco 2025. Uma aula magistral para vivenciar o ritual que nos define como argentinos.',
          img: 'https://i.ytimg.com/vi/2h8npQGl0lk/maxresdefault.jpg',
          alt: 'Mestre assadora preparando um churrasco tradicional argentino',
          modalType: 'details',
          details: {
            fullDescription: `Prepare-se para uma imersão total no ritual mais sagrado da Argentina: o churrasco. Esta experiência vai além de uma simples refeição; é uma aula magistral onde a paixão pelo fogo e pela carne se unem.
            Você aprenderá todos os segredos para dominar as brasas, desde a seleção da lenha até os pontos de cozimento perfeitos para cada corte, e a preparação do chimichurri ideal.
            Com a vencedora do 1º prêmio do Campeonato Federal de Churrasco de 2025, você não apenas degustará os sabores mais autênticos, mas também viverá o espírito da nossa tradição.`,
            includes: [
              'Traslado do seu alojamento (opcional)',
              'Workshop interativo de acendimento de fogo, técnicas de cozimento e segredos do chimichurri.',
              'Comida e bebida: degustação de cortes de carne premium e Vinho de Córdoba durante a experiência.',
              'Serviço privado com atendimento personalizado.'
            ]
          }
        },
        {
          id: 'cabalgata',
          title: 'Cavalgada Brocheriana',
          duration: '6 Dias / 5 Noites',
          price: 'Consulte-nos!',
          description: 'Recrie o lendário caminho do Santo Cura Brochero. Uma peregrinação a cavalo por paisagens imponentes, conectando-se com a história, a fé e a cultura gaúcha em sua máxima expressão.',
          img: 'https://fotos.perfil.com/2025/03/07/trim/1280/720/cabalgata-brocheriana-1980261.jpg',
          alt: 'Cavaleiros a cavalo atravessando uma paisagem montanhosa na Cavalgada Brocheriana',
          modalType: 'details',
          details: {
            fullDescription: 'Uma travessia épica cruzando as Altas Cumbres, seguindo os passos do Santo José Gabriel Brochero.',
            program: [
              'Dia 1: Recepção e palestra técnica.',
              'Dia 2: Início da travessia. Noite na montanha.',
              'Dia 3: Travessia por pampas de altitude.',
              'Dia 4: Descida para o Vale de Traslasierra.',
              'Dia 5: Chegada a Villa Cura Brochero.',
              'Dia 6: Café da manhã e despedida.'
            ],
            includes: [
              'Cavalos equipados e mansos',
              'Guias habilitados',
              'Seguro de acidentes pessoais',
              'Todas as refeições',
              'Hospedagem em refúgios de montanha'
            ]
          }
        },
        {
          id: 'nutricion',
          title: 'EXPERIÊNCIAS VITAIS', 
          duration: 'Fim de Semana',
          price: 'Consulte-nos!',
          description: 'Uma pausa para se reconectar em um ambiente natural. Este retiro de bem-estar combina ioga, meditação, workshops de alimentação consciente e terapias holísticas para nutrir corpo, mente e alma.',
          img: 'https://static.excelenciasgourmet.com/cdn/ff/b-jaroNkllZyMIbhu01ZL49nuDUYeONPkqK68blvp2g/1721683343/public/2020-04/germinados-alimentos_0.jpg',
          alt: 'Mesa com alimentos saudáveis e orgânicos em um retiro de bem-estar',
          modalType: 'details',
          details: {
            fullDescription: 'Desconectar para reconectar. Um fim de semana projetado para limpar o corpo e a mente.',
            includes: [
              { icon: <Heart className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Hospedagem 3 ou 4 noites em pousada serrana' },
              { icon: <Leaf className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Pensão completa (alimentação consciente e orgânica)' },
              { icon: <Check className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Yoga e Harmonização - Análise de Dosha' },
              { icon: <Leaf className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Workshop de Nutrição Vital e Micro Hortas Orgânicas' },
              { icon: <Check className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Caminhadas conscientes por trilhas nativas' }
            ]
          },
          externalLink: 'https://drive.google.com/file/d/1_1liPZEfhBthSgsJSDJw-ph9cxHonuq3/view?usp=sharing' 
        },
        {
          id: 'casinos',
          title: 'Cassinos: O Tour Definitivo',
          duration: 'Noite Inteira',
          price: 'Consulte-nos!',
          description: 'Viva uma noite de glamour e adrenalina com nosso tour VIP pelos cassinos mais exclusivos de Córdoba. Inclui traslados privados, coquetéis de boas-vindas e acesso às melhores mesas de jogo.',
          img: 'https://www.carlospazvivo.com/wp-content/uploads//2021/07/casino_carlos_paz-1280x720-1.jpg',
          alt: 'Exterior moderno de um cassino iluminado à noite',
          modalType: 'details',
          details: {
            fullDescription: 'A noite de Córdoba se veste de gala. Desfrute de um tour exclusivo pelas salas de jogos mais importantes.',
            includes: [
              'Traslado privado ida e volta',
              'Coquetel de boas-vindas',
              'Jantar show (opcional)',
              'Fichas de cortesia',
              'Acesso VIP'
            ]
          }
        }
      ],
      button: 'Ver Experiencia',
      catalogButton: 'Consulte o Catálogo completo Aquí'
    },
    en: {
      title: 'Build Your Own Córdoba',
      subtitle: 'We design unique experiences for you to discover the essence of Córdoba your way.',
      whatsappButton: 'Inquire on WhatsApp',
      viewDocumentButton: 'View Document',
      experiences: [
        {
          id: 'fin-de-ano',
          title: 'New Year\'s Eve in Villa Carlos Paz',
          duration: '4 Days / 3 Nights',
          price: 'USD 360.-',
          description: 'Welcome the new year in the heart of the mountains. Includes transfers, 3 nights in a hotel with panoramic views, half board, an unforgettable New Year\'s Eve dinner, and access to the vibrant local casino.',
          img: 'https://srt-assets.tadevel-cdn.com/63a5d6d85e63c2e79c9be04d/720.jpeg',
          alt: 'New Year\'s Eve party with fireworks in Villa Carlos Paz',
          modalType: 'image',
          modalImage: 'https://horizons-cdn.hostinger.com/e605b74a-e82f-410e-8c33-9a97eb037b9b/0364da2abe89729448b041fc9015d2d6.png'
        },
        {
          id: 'la-cantina',
          title: 'La Cantina Wine Experience',
          duration: 'Half Day',
          price: 'Contact us!',
          description: 'A sensory journey to 16th-century vineyards in two versions: Urban, in the city, or In the Vineyard, in Colonia Caroya. Uncover the secrets of Argentina\'s first wine region.',
          modalType: 'details',
          details: {
            fullDescription: 'Immerse yourself in the living history of Córdoba wine. This experience takes you through the flavors and aromas that define our land. Our sommelier will surprise you with an unexpected selection, guiding you through questions to discover your preferences. Includes pairing with a traditional cold cuts board to accompany the tasting in Bohemian Crystal glasses. Also, you can play at being a winemaker for a day and create your own blend.',
            options: [
              { name: 'Urban', desc: 'Exclusive tasting in a historic cellar in Córdoba City.' },
              { name: 'Vineyard', desc: 'Visit to a boutique winery with a vineyard tour. Transfer is included.' }
            ],
            includes: [
              'Tasting of 4 premium wines',
              'Specialized sommelier guide',
              'Transfers (optional for Urban, included for Vineyard)'
            ]
          },
          img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzP33-KZ5uSEaAwHjInDqHAWnu8LBel54Skw&s',
          alt: 'Glass of red wine with vineyards in the background, representing the Cantina Wine Experience'
        },
        {
          id: 'asado',
          title: 'Traditional Asado: Immersive Workshop',
          duration: 'Half Day',
          price: 'Contact us!',
          description: 'Learn all the secrets of fire from the 1st prize winner of the 2025 Federal Asado Championship. A masterclass to experience the ritual that defines us as Argentinians.',
          img: 'https://i.ytimg.com/vi/2h8npQGl0lk/maxresdefault.jpg',
          alt: 'Female grill master preparing a traditional Argentine asado',
          modalType: 'details',
          details: {
            fullDescription: `Prepare for a total immersion in Argentina's most sacred ritual: the asado. This experience goes beyond a simple meal; it's a masterclass where the passion for fire and meat come together.
            You will learn all the secrets to mastering the embers, from selecting the firewood to the perfect cooking points for each cut, and the preparation of the ideal chimichurri.
            Led by the winner of the 1st prize in the 2025 Federal Asado Championship, you will not only taste the most authentic flavors but also experience the spirit of our tradition.`,
            includes: [
              'Transfer from your accommodation (optional)',
              'Interactive workshop on fire lighting, cooking techniques, and chimichurri secrets.',
              'Food and drink: tasting of premium meat cuts and Córdoba Wine during the experience.',
              'Private service with personalized attention.'
            ]
          }
        },
        {
          id: 'cabalgata',
          title: 'Brocheriana Horseback Ride',
          duration: '6 Days / 5 Nights',
          price: 'Contact us!',
          description: 'Recreate the legendary path of Saint Cura Brochero. A horseback pilgrimage through stunning landscapes, connecting with history, faith, and gaucho culture at its finest.',
          img: 'https://fotos.perfil.com/2025/03/07/trim/1280/720/cabalgata-brocheriana-1980261.jpg',
          alt: 'Horse riders crossing a mountainous landscape on the Brocheriana Horseback Ride',
          modalType: 'details',
          details: {
            fullDescription: 'An epic journey crossing the High Peaks, following the footsteps of Saint José Gabriel Brochero.',
            program: [
              'Day 1: Reception and technical talk.',
              'Day 2: Start of the crossing. Night in the mountains.',
              'Day 3: Crossing through high pampas.',
              'Day 4: Descent to Traslasierra Valley.',
              'Day 5: Arrival at Villa Cura Brochero.',
              'Day 6: Breakfast and farewell.'
            ],
            includes: [
              'Equipped and gentle horses',
              'Authorized guides',
              'Personal accident insurance',
              'All meals',
              'Accommodation in mountain shelters'
            ]
          }
        },
        {
          id: 'nutricion',
          title: 'EXPERIÊNCIAS VITAIS', 
          duration: 'Weekend',
          price: 'Contact us!',
          description: 'A pause to reconnect in a natural setting. This wellness retreat combines yoga, meditation, mindful eating workshops, and holistic therapies to nourish your body, mind, and soul.',
          img: 'https://static.excelenciasgourmet.com/cdn/ff/b-jaroNkllZyMIbhu01ZL49nuDUYeONPkqK68blvp2g/1721683343/public/2020-04/germinados-alimentos_0.jpg',
          alt: 'Table with healthy and organic food at a wellness retreat',
          modalType: 'details',
          details: {
            fullDescription: 'Disconnect to reconnect. A weekend designed to cleanse the body and mind in a peaceful mountain environment.',
            includes: [
              { icon: <Heart className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: '3 or 4 nights accommodation in mountain inn' },
              { icon: <Leaf className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Full board (conscious and organic food)' },
              { icon: <Check className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Yoga and Harmonization - Dosha Analysis' },
              { icon: <Leaf className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Workshop on Vital Nutrition and Organic Micro Gardens' },
              { icon: <Check className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />, text: 'Conscious walks along native trails' }
            ]
          },
          externalLink: 'https://drive.google.com/file/d/1_1liPZEfhBthSgsJSDJw-ph9cxHonuq3/view?usp=sharing' 
        },
        {
          id: 'casinos',
          title: 'Casinos: The Ultimate Tour',
          duration: 'Full Night',
          price: 'Contact us!',
          description: 'Experience a night of glamour and adrenaline with our VIP tour of Córdoba\'s most exclusive casinos. Includes private transfers, welcome cocktails, and access to the best gaming tables.',
          img: 'https://www.carlospazvivo.com/wp-content/uploads//2021/07/casino_carlos_paz-1280x720-1.jpg',
          alt: 'Modern exterior of a casino lit up at night',
          modalType: 'details',
          details: {
            fullDescription: 'Córdoba\'s night dresses up. Enjoy an exclusive tour of the most important gaming halls.',
            includes: [
              'Private round-trip transfer',
              'Welcome cocktail',
              'Dinner show (optional)',
              'Courtesy chips',
              'VIP access'
            ]
          }
        }
      ],
      button: 'Ver Experiencia',
      catalogButton: 'Consulte el Catálogo completo Aquí'
    }
  };

  const t = translations[language];

  const getLink = (exp) => {
    const message = encodeURIComponent(`Hola, me interesa saber más sobre la experiencia: ${exp.title}`);
    return `https://wa.me/543541267891?text=${message}`;
  };

  return (
    <section id="arma-cordoba" className="py-24 bg-blue-50/20">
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
          <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto">{t.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-400 group flex flex-col border border-gray-200/80"
            >
              <div className="relative h-56 overflow-hidden">
                {exp.img && (
                  <img src={exp.img} alt={exp.alt} className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110" />
                )}
                 <div className="absolute top-4 right-4 bg-gray-900/70 text-white text-sm font-bold px-3 py-1.5 rounded-full backdrop-blur-sm">
                  {exp.price}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-sm font-medium text-emerald-600 mb-2">{exp.duration}</span>
                <h3 className="text-xl font-semibold text-gray-800 mb-3 leading-tight">{exp.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed mb-6 flex-grow">{exp.description}</p>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full mt-auto border-emerald-600 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700">
                      {t.button}
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className={exp.modalType === 'image' ? "max-w-2xl p-0 overflow-hidden bg-transparent border-none shadow-none" : "max-w-2xl"}>
                    {exp.modalType === 'image' ? (
                      <div className="relative w-full h-full flex flex-col items-center">
                        <img 
                          src={exp.modalImage} 
                          alt={exp.title} 
                          className="w-full h-auto rounded-lg shadow-2xl"
                        />
                        <div className="mt-4 w-full flex justify-center">
                           <Button asChild className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-full shadow-lg">
                              <a href={getLink(exp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                <MessageCircle className="w-5 h-5" />
                                {t.whatsappButton}
                              </a>
                            </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-bold text-white mb-2">{exp.title}</DialogTitle>
                          <DialogDescription className="text-base text-gray-300 whitespace-pre-line">
                            {exp.details.fullDescription}
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="mt-4 space-y-6">
                          {exp.details.options && (
                            <div className="bg-gray-800 p-4 rounded-lg">
                              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-emerald-400" /> Opciones Disponibles
                              </h4>
                              <ul className="space-y-3">
                                {exp.details.options.map((opt, i) => (
                                  <li key={i} className="text-sm text-gray-300">
                                    <span className="font-medium text-emerald-500">{opt.name}:</span> {opt.desc}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {exp.details.program && (
                            <div>
                              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-emerald-400" /> Itinerario
                              </h4>
                              <ul className="space-y-2">
                                {exp.details.program.map((item, i) => (
                                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                                    <span className="min-w-[6px] h-[6px] rounded-full bg-emerald-400 mt-1.5"></span>
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {exp.details.includes && (
                            <div>
                              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                                <Check className="w-4 h-4 text-emerald-400" /> Qué Incluye
                              </h4>
                              <ul className="grid grid-cols-1 gap-2"> {/* Removed sm:grid-cols-2 */}
                                {exp.details.includes.map((item, i) => (
                                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                                    {item.icon ? item.icon : <Check className="w-3 h-3 text-emerald-500 mt-1 shrink-0" />}
                                    {item.text ? item.text : item} {/* Handle both string and object formats */}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-end">
                            {exp.id === 'nutricion' && exp.externalLink && (
                              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto">
                                <a href={exp.externalLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                  <LinkIcon className="w-4 h-4" />
                                  {t.viewDocumentButton}
                                </a>
                              </Button>
                            )}
                            <Button asChild className="bg-green-600 hover:bg-green-700 text-white w-full sm:w-auto">
                              <a href={getLink(exp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                <MessageCircle className="w-4 h-4" />
                                {t.whatsappButton}
                              </a>
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                  </DialogContent>
                </Dialog>

              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button asChild size="lg" className="bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold text-lg px-10 py-8 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300 ease-in-out group">
                  <a href="https://planificadorycatalogo.netlify.app/" target="_blank" rel="noopener noreferrer">
                      <Sparkles className="w-5 h-5 mr-3 text-yellow-300 transition-transform duration-500 group-hover:rotate-180" />
                      {t.catalogButton}
                  </a>
              </Button>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ArmaTuPropiaCordoba;