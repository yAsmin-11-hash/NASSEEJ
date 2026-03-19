
import React from 'react';
import { Link } from 'react-router-dom';
import { motion, Variants, useScroll, useTransform } from 'motion/react';
import { Language } from '../types';
import { translations } from '../translations';
import { ASSETS } from '../constants';

const Reveal: React.FC<{ 
  children: React.ReactNode; 
  delay?: number; 
  duration?: number; 
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
  scale?: boolean;
}> = ({ 
  children, 
  delay = 0,
  duration = 0.8,
  direction = 'up',
  className = "",
  scale = false
}) => {
  const variants: Variants = {
    hidden: { 
      opacity: 0, 
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
      scale: scale ? 0.95 : 1,
      filter: "blur(10px)"
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0, 
      scale: 1,
      filter: "blur(0px)",
      transition: { 
        duration, 
        delay, 
        ease: [0.23, 1, 0.32, 1] 
      } 
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const About: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === 'ar';
  const t = (key: string) => translations[key]?.[lang] || key;
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  
  return (
    <div className="bg-black text-[#FFFEF4] selection:bg-[#C9A24D] selection:text-[#FFFEF4] overflow-hidden">
      {/* Hero Header Segment */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 pt-32 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#C9A24D]/10 via-transparent to-black pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
        
        <div className="relative z-10 space-y-12 max-w-5xl">
          <Reveal duration={1.2} scale>
            <p className="text-[#C9A24D] uppercase tracking-[1em] text-[10px] font-bold mb-4">
              {isAr ? 'جوهر نسيج' : 'L\'Essence de NASSEEJ'}
            </p>
          </Reveal>
          
          <Reveal delay={0.2} duration={1.5} scale>
            <h1 className="text-6xl md:text-[12rem] font-serif italic leading-none text-[#FFFEF4] reveal-mask">
              {isAr ? 'قصة من الخيوط' : 'Une Histoire de Fils'}
            </h1>
          </Reveal>
          
          <Reveal delay={0.5} duration={1}>
            <div className="flex flex-col items-center gap-8">
              <div className="w-px h-32 bg-gradient-to-b from-[#C9A24D] to-transparent opacity-40"></div>
              <p className="text-[11px] uppercase tracking-[0.5em] text-gray-500 font-bold max-w-xs leading-relaxed">
                {isAr ? 'حيث تلتقي الفخامة بالإبداع' : 'Où le luxe rencontre la créativité'}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Floating background elements */}
        <motion.div 
          animate={{ 
            y: [0, -40, 0],
            x: [0, 20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-[#C9A24D]/5 blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ 
            y: [0, 40, 0],
            x: [0, -20, 0],
            rotate: [0, -10, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-[#C9A24D]/5 blur-[120px] rounded-full"
        />
      </section>

      {/* Main Story Segment */}
      <section className="py-60 px-6 overflow-hidden bg-black relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24 lg:gap-40 items-center">
            <div className="relative">
              <Reveal duration={1.8} direction={isAr ? 'right' : 'left'} scale>
                <div className="relative group perspective-1000">
                  <motion.div
                    style={{ y: y1 }}
                    whileHover={{ scale: 1.02, rotateY: isAr ? -5 : 5 }}
                    transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                    className="relative z-10"
                  >
                    <img 
                      src={ASSETS.navyGold}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[4/5] object-cover border border-[#C9A24D]/20 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000"
                      alt="NASSEEJ Craftsmanship"
                    />
                  </motion.div>
                  <div className="absolute -inset-10 border border-[#C9A24D]/10 -z-10 group-hover:scale-105 transition-transform duration-1000"></div>
                </div>
              </Reveal>
              
              <Reveal delay={0.8} duration={1.2} direction="up" className={`absolute -bottom-12 ${isAr ? '-left-12' : '-right-12'} z-20`}>
                <motion.div 
                  style={{ y: y2 }}
                  className="w-64 h-64 bg-[#C9A24D] p-12 flex items-center justify-center text-black font-serif text-3xl text-center italic leading-tight shadow-2xl gold-glow"
                >
                  {isAr ? 'شغف بلا حدود' : 'Passion Sans Limites'}
                </motion.div>
              </Reveal>
            </div>
            
            <div className="space-y-20">
              <div className="space-y-8">
                <Reveal delay={0.2} direction="up" scale>
                  <h2 className="text-5xl md:text-8xl font-serif italic leading-[1.1] text-[#FFFEF4] reveal-mask">
                    {isAr ? 'حيث يلتقي التراث بالفخامة المعاصرة' : 'Où l\'Héritage rencontre le Luxe Contemporain'}
                  </h2>
                </Reveal>
                <Reveal delay={0.4} duration={1.5}>
                  <div className="w-24 h-px bg-[#C9A24D] opacity-50"></div>
                </Reveal>
              </div>
              
              <div className="space-y-12 text-gray-400 text-2xl leading-relaxed font-serif italic opacity-90">
                <Reveal delay={0.6}>
                  <p>
                    {isAr 
                      ? 'تأسست NASSEEJ لتكون وجهة الراغبين في التميز. نحن لا نبيع مجرد أقمشة، بل نقدم حلولاً جمالية تضفي دفءاً وشخصية على منازلكم وفنادقكم ومكاتبكم.'
                      : 'Fondée pour être la destination de ceux qui recherchent l\'exceptionnel, NASSEEJ n\'est pas seulement une boutique de tissus. Nous offrons des solutions esthétiques qui apportent chaleur et caractère à vos espaces.'}
                  </p>
                </Reveal>
                <Reveal delay={0.8}>
                  <p>
                    {isAr 
                      ? 'من اختيار الخيوط à la touche finale في التركيب، فريقنا من الخبراء يضمن لكم تجربة فريدة ترقى لمستوى تطلعاتكم الأكثر رقياً.'
                      : 'Du choix des fils à la touche finale de l\'installation, notre équipe d\'experts vous garantit une expérience unique à la hauteur de vos aspirations les plus prestigieuses.'}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Highlights Segment */}
      <section className="py-60 px-6 border-t border-white/5 bg-[#050505] relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 lg:gap-24">
          {[
            { img: ASSETS.redTribal, title: isAr ? 'اختيار الخامات' : 'Sélection des Matières', desc: isAr ? 'نبحث في أفضل المصانع العالمية لنجد لك أنسجة تروي قصص الفخامة والرقي.' : 'Nous parcourons les meilleures manufactures mondiales pour dénicher des textiles qui racontent une histoire de noblesse.' },
            { img: ASSETS.blackFeather, title: isAr ? 'حرفة يدوية' : 'Artisanat d\'Exception', desc: isAr ? 'كل قطعة تخيط بأيدي فنانين يقدسون الدقة والجمال كمعيار لا غنى عنه.' : 'Chaque pièce est cousue par des mains expertes qui vouent un culte à la précision et à l\'harmonie.' },
            { img: ASSETS.blueGeo, title: isAr ? 'تركيب متقن' : 'Installation Studio', desc: isAr ? 'نهاية الرحلة هي اللمسة التي تغير أبعاد المكان وتمنحه الروح والجاذبية.' : 'Le voyage s\'achève par la touche finale qui transforme les volumes et insuffle une âme à votre demeure.' }
          ].map((item, idx) => (
            <Reveal key={idx} delay={0.2 * idx} direction="up" scale>
              <div className="space-y-12 group">
                <div className="aspect-[4/5] overflow-hidden bg-black border border-white/5 relative">
                  <motion.img 
                    src={item.img} 
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
                    className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" 
                    alt={item.title} 
                    loading="lazy" 
                    decoding="async" 
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-1000"></div>
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent opacity-60"></div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="text-[#C9A24D] font-serif italic text-xl">0{idx + 1}</span>
                    <div className="h-px w-8 bg-[#C9A24D]/30"></div>
                    <h4 className="text-3xl font-serif italic text-[#FFFEF4] group-hover:text-[#C9A24D] transition-colors duration-500">{item.title}</h4>
                  </div>
                  <p className="text-lg text-gray-500 font-serif italic leading-relaxed opacity-80">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Final Call to Action Segment */}
      <section className="py-80 px-6 bg-black text-center border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#C9A24D]/5 blur-[150px] pointer-events-none"></div>
        <Reveal duration={1.2} direction="up" scale>
          <div className="max-w-6xl mx-auto space-y-24">
            <h2 className="text-6xl md:text-[12rem] font-serif italic leading-tight text-[#FFFEF4] reveal-mask">
              {isAr ? 'ابدأ رحلة الأناقة اليوم' : 'Inaugurez Votre Élégance'}
            </h2>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/products"
                className="inline-block bg-[#C9A24D] text-black px-24 py-10 font-bold uppercase tracking-[0.6em] text-[14px] shadow-2xl gold-glow relative overflow-hidden group"
              >
                <span className="relative z-10">{t('heroCTA')}</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default About;
