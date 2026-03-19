import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { translations } from '../translations';
import { Link } from 'react-router-dom';

interface Hotspot {
  id: string;
  x: string;
  y: string;
  title: string;
  price: string;
  desc: string;
}

interface Room {
  id: number;
  title: string;
  image: string;
  description: string;
  hotspots: Hotspot[];
}

const Showroom: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = (key: string) => translations[key]?.[lang] || key;
  const isAr = lang === 'ar';

  const [activeRoom, setActiveRoom] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);

  const rooms: Room[] = [
    {
      id: 0,
      title: isAr ? "الصالون الملكي" : "Le Salon Royal",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80",
      description: isAr ? "تجربة الفخامة المطلقة مع ستائر الجاكار المذهبة والأثاث المخملي." : "Vivez le luxe absolu avec des rideaux en jacquard doré et un mobilier en velours.",
      hotspots: [
        { id: 'h1', x: '30%', y: '40%', title: isAr ? "ستائر الجاكار" : "Rideaux Jacquard", price: "8500 DA/m", desc: isAr ? "نسيج فاخر مع تفاصيل دقيقة." : "Un tissage complexe avec des détails raffinés." },
        { id: 'h2', x: '70%', y: '60%', title: isAr ? "أريكة مخملية" : "Canapé Velours", price: "Sur Devis", desc: isAr ? "راحة لا مثيل لها مع لمسة ملكية." : "Un confort inégalé avec une touche royale." }
      ]
    },
    {
      id: 1,
      title: isAr ? "جناح النوم العصري" : "La Suite Moderne",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7eaa511?auto=format&fit=crop&q=80",
      description: isAr ? "هدوء وأناقة مع منسوجات الكتان الطبيعي والألوان الهادئة." : "Sérénité et élégance avec des textiles en lin naturel et des tons apaisants.",
      hotspots: [
        { id: 'h3', x: '50%', y: '50%', title: isAr ? "غطاء السرير" : "Parure de Lit", price: "12000 DA", desc: isAr ? "قطن مصري 100% لنوم هانئ." : "100% coton égyptien pour un sommeil paisible." }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-[#FFFEF4] pt-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-6 text-center"
        >
          <span className="text-[#C9A24D] uppercase tracking-[0.8em] text-[10px] font-bold">Immersion</span>
          <h1 className="text-6xl md:text-9xl font-serif italic reveal-mask">{isAr ? "المعرض الافتراضي" : "Showroom Virtuel"}</h1>
          <p className="text-gray-400 text-xl font-serif italic max-w-2xl mx-auto opacity-70 leading-relaxed">
            {isAr ? "استكشف تصاميمنا في بيئات واقعية وتفاعل مع كل تفصيل." : "Explorez nos créations dans des environnements réalistes et interagissez avec chaque détail."}
          </p>
        </motion.div>
      </div>

      {/* Room Selector */}
      <div className="flex justify-center gap-12 mb-16 relative z-20">
        {rooms.map((room) => (
          <button
            key={room.id}
            onClick={() => { setActiveRoom(room.id); setSelectedHotspot(null); }}
            className={`group relative text-[10px] uppercase tracking-[0.5em] font-bold py-4 transition-all ${activeRoom === room.id ? 'text-[#C9A24D]' : 'text-gray-500 hover:text-white'}`}
          >
            {room.title}
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-px bg-[#C9A24D]"
              initial={false}
              animate={{ scaleX: activeRoom === room.id ? 1 : 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            />
          </button>
        ))}
      </div>

      {/* Interactive Stage */}
      <div className="relative aspect-video max-w-[1800px] mx-auto overflow-hidden group shadow-[0_0_100px_rgba(0,0,0,0.5)] border-y border-white/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoom}
            initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-0"
          >
            <img 
              src={rooms[activeRoom].image} 
              className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-[2s]" 
              alt={rooms[activeRoom].title} 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
          </motion.div>
        </AnimatePresence>

        {/* Hotspots */}
        <AnimatePresence>
          {rooms[activeRoom].hotspots.map((spot) => (
            <motion.button
              key={spot.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ delay: 0.8, type: "spring", damping: 15 }}
              onClick={() => setSelectedHotspot(spot)}
              className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 z-20 group/spot"
              style={{ left: spot.x, top: spot.y }}
            >
              <span className="absolute inset-0 bg-[#C9A24D] rounded-full animate-ping opacity-30"></span>
              <span className="absolute inset-0 bg-[#C9A24D]/20 backdrop-blur-sm rounded-full border border-[#C9A24D]/40 flex items-center justify-center group-hover/spot:scale-125 transition-transform duration-500 shadow-[0_0_20px_rgba(201,162,77,0.4)]">
                <span className="w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]"></span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>

        {/* Hotspot Detail Overlay */}
        <AnimatePresence>
          {selectedHotspot && (
            <motion.div
              initial={{ opacity: 0, x: 40, filter: 'blur(10px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: 40, filter: 'blur(10px)' }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="absolute right-10 top-1/2 -translate-y-1/2 w-96 bg-black/80 backdrop-blur-2xl border border-[#C9A24D]/30 p-10 z-30 space-y-8 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <button 
                onClick={() => setSelectedHotspot(null)}
                className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="space-y-3">
                <span className="text-[#C9A24D] text-[10px] uppercase tracking-[0.6em] font-bold">Détail d'Exception</span>
                <h3 className="text-3xl font-serif italic text-[#FFFEF4]">{selectedHotspot.title}</h3>
                <div className="w-12 h-px bg-[#C9A24D]/40"></div>
              </div>
              <p className="text-gray-400 text-lg font-serif italic leading-relaxed opacity-80">
                {selectedHotspot.desc}
              </p>
              <div className="text-3xl font-serif text-[#C9A24D] tabular-nums">
                {selectedHotspot.price}
              </div>
              <Link 
                to="/products"
                className="block w-full bg-[#C9A24D] text-black text-center py-5 text-[10px] uppercase tracking-[0.5em] font-bold hover:scale-[1.02] transition-all shadow-xl gold-glow"
              >
                {isAr ? "عرض في الكتالوج" : "Voir au catalogue"}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Room Info Overlay */}
        <div className="absolute bottom-16 left-16 z-10 max-w-xl space-y-6 pointer-events-none">
          <motion.div
            key={`info-${activeRoom}`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          >
            <h2 className="text-5xl md:text-7xl font-serif italic text-[#FFFEF4] mb-4">
              {rooms[activeRoom].title}
            </h2>
            <p className="text-gray-300 text-xl font-serif italic opacity-70 leading-relaxed">
              {rooms[activeRoom].description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Brand Voice Section */}
      <section className="py-60 px-6 bg-black border-t border-white/5 mt-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#C9A24D,transparent_70%)]"></div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center space-y-16 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-serif italic leading-tight text-[#FFFEF4]"
          >
            {isAr ? "نسيج: حيث تلتقي الأصالة بالفخامة العصرية" : "Nasseej : Où l'authenticité rencontre le luxe moderne"}
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            className="h-px bg-[#C9A24D] mx-auto opacity-40"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.8 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-2xl md:text-3xl font-serif italic leading-relaxed max-w-4xl mx-auto"
          >
            {isAr ? "نحن لا نبيع مجرد أقمشة، بل نصمم تجارب بصرية تروي قصة منزلك. كل خيط يتم اختياره بعناية ليعكس ذوقك الرفيع وتراثنا الغني." : "Nous ne vendons pas seulement des tissus, nous concevons des expériences visuelles qui racontent l'histoire de votre foyer. Chaque fil est choisi avec soin pour refléter votre goût raffiné et notre riche héritage."}
          </motion.p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 pt-12">
            {[
              { val: "15+", label: isAr ? "سنوات خبرة" : "Années d'expertise" },
              { val: "500+", label: isAr ? "مشروع مكتمل" : "Projets réalisés" },
              { val: "100%", label: isAr ? "صناعة يدوية" : "Artisanal" }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                className="text-center group"
              >
                <p className="text-5xl font-serif text-[#C9A24D] mb-4 group-hover:scale-110 transition-transform duration-500">{stat.val}</p>
                <p className="text-[10px] uppercase tracking-[0.5em] text-gray-500 font-bold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Showroom;
