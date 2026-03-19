
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence, Variants } from 'motion/react';
import { PRODUCTS, REAL_IMAGE_PATH, BLOG_POSTS, ASSETS } from '../constants';
import AnimatedNumber from '../components/AnimatedNumber';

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

const CheckIcon: React.FC = () => (
  <svg className="w-5 h-5 text-[#FFFEF4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
);

const AccordionItem: React.FC<{ 
  question: string; 
  answer: string; 
  isOpen: boolean; 
  onClick: () => void;
  lang: Language;
}> = ({ question, answer, isOpen, onClick, lang }) => {
  const isAr = lang === 'ar';
  return (
    <div className="border-b border-white/5 overflow-hidden">
      <button 
        onClick={onClick}
        className="w-full py-8 flex items-center justify-between text-left group transition-all"
      >
        <span className={`text-lg md:text-xl font-serif italic transition-all ${isOpen ? 'text-[#FFFEF4]' : 'text-white group-hover:text-[#FFFEF4]/80'}`}>
          {question}
        </span>
        <span className={`transform transition-transform duration-500 text-[#FFFEF4] ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <p className={`text-gray-400 font-light leading-relaxed max-w-3xl pb-8 ${isAr ? 'font-arabic' : 'font-serif italic'}`}>
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Home: React.FC<{ lang: Language }> = ({ lang }) => {
  const navigate = useNavigate();
  const t = (key: string) => translations[key]?.[lang] || key;
  const isAr = lang === 'ar';

  const [calcWidth, setCalcWidth] = useState(2.5);
  const [calcHeight, setCalcHeight] = useState(2.6);
  const [calcFabric, setCalcFabric] = useState('moderne');
  const [selectedUpgrades, setSelectedUpgrades] = useState({
    doublure: false,
    finition: false
  });

  const [showToast, setShowToast] = useState(false);
  const [isCoping, setIsCoping] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const calculateBasePrice = useCallback(() => {
    const fullness = 1.8;
    const surfaceArea = calcWidth * calcHeight * fullness;
    const selectedProduct = PRODUCTS.find(p => p.id === calcFabric);
    const pricePerMeter = selectedProduct?.pricePerMeter || 0;
    return Math.round(surfaceArea * pricePerMeter);
  }, [calcWidth, calcHeight, calcFabric]);

  const calculateUpgradesPrice = useCallback(() => {
    let total = 0;
    if (selectedUpgrades.doublure) total += 4500;
    if (selectedUpgrades.finition) total += 3800;
    return total;
  }, [selectedUpgrades]);

  const calculateTotalPrice = () => calculateBasePrice() + calculateUpgradesPrice();

  const handleConversion = async (platform: 'wa' | 'ig') => {
    const total = calculateTotalPrice();
    const product = PRODUCTS.find(p => p.id === calcFabric);
    const fabricName = product?.name[lang] || '';
    const options = [
      selectedUpgrades.doublure ? t('calcOptionDoublure') : '', 
      selectedUpgrades.finition ? t('calcOptionCouture') : ''
    ].filter(Boolean).join(', ');
    
    const msg = `${t('waBaseMsg')}\n\n🏆 Textile : ${fabricName}\n📐 Dimensions : ${calcWidth}m x ${calcHeight}m\n💎 Finitions : ${options || 'Standard Premium'}\n💰 ${t('waPricePrefix')}${total.toLocaleString()} DA\n\n✨ Je souhaite un rendez-vous VIP pour valider les textures.`;
    
    if (platform === 'wa') {
      window.open(`https://wa.me/213770433924?text=${encodeURIComponent(msg)}`, '_blank');
    } else {
      setIsCoping(true);
      try {
        await navigator.clipboard.writeText(msg);
        setShowToast(true);
        setTimeout(() => {
          window.open(`https://ig.me/m/nasseej_print/`, '_blank');
          setIsCoping(false);
          setTimeout(() => setShowToast(false), 5000);
        }, 500);
      } catch (err) {
        window.open(`https://ig.me/m/nasseej_print/`, '_blank');
        setIsCoping(false);
      }
    }
  };

  const faqs = [
    { q: t('faqFabricCareQ'), a: t('faqFabricCareA') },
    { q: t('faqCustomProcessQ'), a: t('faqCustomProcessA') },
    { q: t('faqDeliveryQ'), a: t('faqDeliveryA') },
  ];

  const collections = [
    {
      title: isAr ? "مجموعة الحرير الإمبراطوري" : "Collection Soie Impériale",
      description: isAr ? "مزيج فاخر من الحرير الطبيعي والتقنيات العصرية، مصمم للمساحات التي تتطلب الأناقة المطلقة والتميز." : "L'excellence du fil de soie rencontre l'audace du design contemporain. Une collection pensée pour les intérieurs où chaque détail est une signature.",
      image: "https://picsum.photos/seed/silk-luxury/1200/800",
      tag: isAr ? "حصري" : "Exclusif"
    },
    {
      title: isAr ? "تراث الكتان النبيل" : "Héritage Lin Noble",
      description: isAr ? "كتان بلجيكي نقي مع لمسات يدوية، يجسد البساطة الراقية والراحة المستدامة التي تتجاوز الزمن." : "La pureté du lin belge sublimée par un artisanat méticuleux. Une ode à la matière brute et à l'élégance intemporelle.",
      image: "https://picsum.photos/seed/linen-luxury/1200/800",
      tag: isAr ? "طبيعي" : "Naturel"
    },
    {
      title: isAr ? "مخمل القصور العتيقة" : "Velours des Palais Antiques",
      description: isAr ? "مخمل كثيف مع نقوش ذهبية دقيقة، يضفي عمقاً ودفئاً ملكياً يروي قصص الفخامة عبر العصور." : "Un velours d'une densité exceptionnelle, capturant la lumière pour révéler des motifs d'une finesse royale. L'âme du luxe classique.",
      image: "https://picsum.photos/seed/velvet-luxury/1200/800",
      tag: isAr ? "كلاسيكي" : "Classique"
    }
  ];

  return (
    <div className="relative bg-black text-[#FFFEF4] selection:bg-[#C9A24D] selection:text-[#FFFEF4]">
      
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm pointer-events-none"
          >
            <div className="bg-[#C9A24D] text-[#FFFEF4] px-12 py-10 rounded-sm shadow-2xl flex flex-col items-center gap-6 max-w-md text-center border-2 border-white/20">
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-12 h-12"
              >
                <svg fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              </motion.div>
              <div className="space-y-2">
                <p className="font-bold uppercase tracking-[0.3em] text-lg">{t('copySuccess')}</p>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-80">{t('pasteHint')}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <motion.div 
          initial={{ scale: 1.3, opacity: 0, filter: "blur(20px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 2.5, ease: [0.23, 1, 0.32, 1] }}
          style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0"
        >
           <img src={REAL_IMAGE_PATH} className="w-full h-full object-cover" alt="Luxury Textile Showcase" />
           <div className="absolute inset-0 bg-black/40"></div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black"></div>
        
        <motion.div 
          style={{ y: contentY }}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
                delayChildren: 0.8
              }
            }
          }}
          className="relative z-10 max-w-6xl mx-auto space-y-12"
        >
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
            }}
            className="inline-block bg-[#C9A24D]/10 border border-[#C9A24D]/30 px-10 py-3 text-[10px] uppercase tracking-[0.8em] text-[#FFFEF4] backdrop-blur-md"
          >
            {t('heroBadge')}
          </motion.div>
          <motion.h1 
            variants={{
              hidden: { opacity: 0, y: 40, filter: "blur(20px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.5, ease: [0.23, 1, 0.32, 1] } }
            }}
            className="text-6xl md:text-[12rem] font-serif italic leading-[0.9] tracking-tight reveal-mask"
          >
            {t('heroHeadline')}
          </motion.h1>
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 0.8, y: 0, transition: { duration: 1.2, ease: [0.23, 1, 0.32, 1] } }
            }}
            className="text-gray-300 text-2xl md:text-4xl font-serif max-w-4xl mx-auto italic leading-relaxed"
          >
            {t('heroSlogan')}
          </motion.p>
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
            }}
            className="flex flex-col sm:flex-row gap-8 justify-center pt-12"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/calculator')} 
              className="bg-[#C9A24D] text-black px-16 py-8 font-bold uppercase tracking-[0.5em] text-[12px] gold-glow shadow-2xl relative overflow-hidden group"
            >
              <span className="relative z-10">{t('heroCTA')}</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
            </motion.button>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/products" 
                className="border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white hover:text-black px-16 py-8 font-bold uppercase tracking-[0.5em] text-[12px] transition-all block"
              >
                {t('heroSecondaryCTA')}
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1.5, ease: "easeOut" }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[9px] uppercase tracking-[0.4em] text-gray-500 font-bold">{isAr ? 'اكتشف المزيد' : 'Découvrir'}</span>
          <div className="w-px h-24 bg-gradient-to-b from-[#C9A24D] via-[#C9A24D]/50 to-transparent animate-pulse"></div>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="py-48 px-6 bg-black border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#C9A24D]/5 blur-[150px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.3 }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-24 md:gap-12 mb-32"
          >
            {[
              { label: t('statExp'), value: 20, suffix: '+' },
              { label: t('statClients'), value: 500, suffix: '+' },
              { label: t('statTypes'), value: 50, suffix: '+' }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: [0.23, 1, 0.32, 1] } }
                }}
                className="text-center space-y-6 group relative"
              >
                <div className="absolute -inset-10 bg-[#C9A24D]/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                <h3 className="text-7xl md:text-9xl font-serif italic text-[#C9A24D] group-hover:scale-110 transition-transform duration-700 relative z-10">
                  <AnimatedNumber value={stat.value} />{stat.suffix}
                </h3>
                <p className="text-[#FFFEF4] text-[11px] uppercase tracking-[0.6em] font-bold opacity-60 group-hover:opacity-100 transition-opacity duration-500 relative z-10">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <Reveal delay={0.6} direction="left">
            <Link 
              to="/about"
              className="flex items-center gap-8 group cursor-pointer w-fit"
            >
              <span className="text-[#C9A24D] text-[11px] uppercase tracking-[0.5em] font-bold group-hover:text-white transition-colors">
                {t('learnMore')}
              </span>
              <div className="h-px w-24 bg-[#C9A24D] group-hover:w-40 transition-all duration-700"></div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Featured Collections Section */}
      <section className="py-60 px-6 bg-black relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-48 space-y-8">
            <Reveal direction="up" scale>
              <span className="text-[#C9A24D] uppercase tracking-[1em] text-[11px] font-bold block mb-4">
                Exclusivité
              </span>
            </Reveal>
            <Reveal delay={0.2} direction="up" scale>
              <h2 className="text-6xl md:text-[10rem] font-serif italic leading-none reveal-mask">
                {isAr ? "مجموعاتنا المختارة" : "Collections Signature"}
              </h2>
            </Reveal>
            <Reveal delay={0.4} duration={1.5}>
              <div className="w-32 h-px bg-gradient-to-r from-transparent via-[#C9A24D] to-transparent mx-auto opacity-40"></div>
            </Reveal>
          </div>

          <div className="space-y-60">
            {collections.map((col, idx) => (
              <div 
                key={idx}
                className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-24 lg:gap-40 items-center group`}
              >
                <div className="flex-1 relative overflow-hidden">
                  <Reveal duration={1.8} direction={idx % 2 === 0 ? 'left' : 'right'} scale>
                    <div className="relative overflow-hidden">
                      <motion.div 
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 2, ease: [0.23, 1, 0.32, 1] }}
                        className="aspect-[4/5] md:aspect-[16/10] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1500"
                      >
                        <img src={col.image} className="w-full h-full object-cover" alt={col.title} />
                      </motion.div>
                      <div className="absolute top-10 left-10 bg-black/80 backdrop-blur-xl px-8 py-3 border border-white/10 shadow-2xl">
                        <span className="text-[11px] uppercase tracking-[0.4em] font-bold text-[#C9A24D]">{col.tag}</span>
                      </div>
                      <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-all duration-1000 m-8 pointer-events-none"></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                    </div>
                  </Reveal>
                </div>
                <div className="flex-1 space-y-12">
                  <Reveal delay={0.2} direction="up" scale>
                    <div className="space-y-6">
                      <div className="flex items-center gap-6">
                        <span className="text-[#C9A24D] font-serif italic text-2xl">0{idx + 1}</span>
                        <div className="h-px w-12 bg-[#C9A24D]/30"></div>
                      </div>
                      <h3 className="text-5xl md:text-8xl font-serif italic leading-tight group-hover:text-[#C9A24D] transition-colors duration-700">{col.title}</h3>
                    </div>
                  </Reveal>
                  <Reveal delay={0.4} direction="up">
                    <p className="text-gray-400 text-2xl md:text-3xl font-serif italic leading-relaxed opacity-80 max-w-2xl">
                      {col.description}
                    </p>
                  </Reveal>
                  <Reveal delay={0.6} direction="up">
                    <Link 
                      to="/products" 
                      className="inline-flex items-center gap-8 group/btn"
                    >
                      <span className="text-[11px] uppercase tracking-[0.6em] font-bold group-hover/btn:text-[#C9A24D] transition-all">
                        {isAr ? "اكتشف المجموعة" : "Découvrir la collection"}
                      </span>
                      <div className="h-px w-16 bg-[#C9A24D] group-hover/btn:w-32 transition-all duration-700"></div>
                    </Link>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Calculator Section */}
      <section id="calculator" className="py-40 px-6 relative overflow-hidden bg-black border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-24 items-start">
            <div className="lg:col-span-7 space-y-16">
              <header className="space-y-6">
                <motion.h2 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                  className="text-5xl md:text-7xl font-serif italic text-[#FFFEF4] leading-tight reveal-mask"
                >
                  {t('calcTitle')}
                </motion.h2>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: 96 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="h-px bg-[#C9A24D]/30"
                />
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="text-gray-500 uppercase tracking-[0.4em] text-xs leading-loose"
                >
                  {t('calcSubtitle')}
                </motion.p>
              </header>

              {/* Fabric Picker */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1 }
                  }
                }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {PRODUCTS.map((p) => (
                  <motion.button 
                    key={p.id} 
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } }
                    }}
                    onClick={() => setCalcFabric(p.id)} 
                    className={`relative aspect-square border transition-all p-4 text-left flex flex-col justify-end overflow-hidden group ${calcFabric === p.id ? 'border-[#C9A24D] bg-[#C9A24D]/5' : 'border-white/5 hover:border-white/20'}`}
                  >
                    <img src={REAL_IMAGE_PATH} className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity" alt="" />
                    <div className="relative z-10">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white">{p.name[lang]}</p>
                      <p className="text-[9px] text-[#FFFEF4] italic">{p.pricePerMeter} DA/m</p>
                    </div>
                    {calcFabric === p.id && (
                      <motion.div 
                        layoutId="fabric-active"
                        className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#C9A24D] rounded-full"
                      />
                    )}
                  </motion.button>
                ))}
              </motion.div>

              {/* Dimensions */}
              <div className="grid grid-cols-2 gap-12">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <label className="text-[11px] uppercase tracking-[0.5em] text-gray-400 font-bold block">{t('calcWidth')}</label>
                  <input type="number" value={calcWidth} onChange={(e) => setCalcWidth(parseFloat(e.target.value) || 0)} className="w-full bg-transparent border-b border-white/10 py-6 text-5xl font-serif focus:outline-none focus:border-[#C9A24D] transition-all" />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="space-y-4"
                >
                  <label className="text-[11px] uppercase tracking-[0.5em] text-gray-400 font-bold block">{t('calcHeight')}</label>
                  <input type="number" value={calcHeight} onChange={(e) => setCalcHeight(parseFloat(e.target.value) || 0)} className="w-full bg-transparent border-b border-white/10 py-6 text-5xl font-serif focus:outline-none focus:border-[#C9A24D] transition-all" />
                </motion.div>
              </div>
            </div>

            {/* Price Preview Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
              className="lg:col-span-5 sticky top-32 lg:p-14 border border-[#C9A24D]/30 bg-black shadow-3xl overflow-hidden group"
            >
              <div className="text-center space-y-12">
                <p className="text-[11px] uppercase tracking-[0.6em] text-gray-500 font-bold">{t('calcEstimate')}</p>
                <div className="text-7xl md:text-8xl font-serif text-[#FFFEF4] tabular-nums">
                  <AnimatedNumber 
                    value={calculateTotalPrice()} 
                    formatter={(val) => Math.floor(val).toLocaleString()}
                  />
                  <span className="text-xl text-gray-700 ml-2">DA</span>
                </div>
                <div className="space-y-6">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleConversion('wa')} 
                    className="w-full bg-[#C9A24D] text-[#FFFEF4] py-7 font-bold uppercase tracking-[0.4em] text-[11px] gold-glow transition-all flex items-center justify-center gap-4 shadow-xl"
                  >
                    ✨ {t('calcAddQuote')}
                  </motion.button>
                  <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => handleConversion('wa')} className="w-full bg-white/5 border border-white/10 py-5 text-[9px] font-bold uppercase tracking-[0.2em] hover:border-[#25D366] transition-all">WHATSAPP</button>
                    <button onClick={() => handleConversion('ig')} disabled={isCoping} className={`w-full py-5 text-[9px] font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${isCoping ? 'bg-[#C9A24D] text-[#FFFEF4]' : 'bg-white/5 border border-white/10 text-white hover:bg-white hover:text-black'}`}>
                      {isCoping ? 'COPIÉ ✓' : 'INSTAGRAM'}
                    </button>
                  </div>
                </div>
                <p className="text-[10px] text-gray-600 uppercase tracking-[0.4em] italic">{t('calcNote')}</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-[#C9A24D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Virtual Showroom Teaser */}
      <section className="py-60 px-6 bg-black border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#C9A24D]/5 to-transparent pointer-events-none"></div>
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <div className="space-y-12">
            <Reveal direction="up" scale>
              <span className="text-[#C9A24D] text-[11px] uppercase tracking-[0.8em] font-bold block">Expérience Immersive</span>
            </Reveal>
            <Reveal delay={0.2} direction="up" scale>
              <h2 className="text-6xl md:text-8xl font-serif italic leading-tight reveal-mask">
                {isAr ? "ادخل إلى عالم نسيج الافتراضي" : "Entrez dans l'univers virtuel de Nasseej"}
              </h2>
            </Reveal>
            <Reveal delay={0.4} direction="up">
              <p className="text-gray-400 text-2xl font-serif italic leading-relaxed max-w-2xl opacity-80">
                {isAr ? "استكشف مجموعاتنا في بيئات ثلاثية الأبعاد مصممة بعناية لتلهم خيالك وتساعدك على اختيار الأفضل لمنزلك." : "Explorez nos collections dans d'élégants environnements 3D méticuleusement conçus pour inspirer votre imagination et vous aider à choisir le meilleur pour votre foyer."}
              </p>
            </Reveal>
            <Reveal delay={0.6} direction="up">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  to="/showroom"
                  className="inline-flex items-center gap-8 bg-[#C9A24D] text-black px-16 py-8 text-[11px] uppercase tracking-[0.6em] font-bold shadow-2xl gold-glow group"
                >
                  <span>{isAr ? "ابدأ الجولة الآن" : "Commencer la visite"}</span>
                  <div className="w-12 h-px bg-black group-hover:w-20 transition-all duration-700"></div>
                </Link>
              </motion.div>
            </Reveal>
          </div>
          <Reveal delay={0.4} direction="right" scale className="relative">
            <div className="relative aspect-video bg-white/5 border border-white/10 overflow-hidden group perspective-2000 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)]">
              <motion.img 
                src="https://picsum.photos/seed/showroom-teaser/1200/800" 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 2, ease: [0.23, 1, 0.32, 1] }}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1500" 
                alt="Showroom Teaser" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  whileHover={{ scale: 1.15 }}
                  className="w-32 h-32 bg-[#C9A24D] rounded-full flex items-center justify-center shadow-3xl cursor-pointer group/play relative"
                >
                  <div className="absolute inset-0 bg-[#C9A24D] rounded-full animate-ping opacity-30"></div>
                  <svg className="w-12 h-12 text-black ml-1 group-hover/play:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </motion.div>
              </div>
              <div className="absolute bottom-10 left-10 flex items-center gap-6">
                <div className="w-3 h-3 bg-[#C9A24D] rounded-full animate-pulse shadow-[0_0_15px_rgba(201,162,77,0.8)]"></div>
                <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-white/80">Live 3D Preview</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Latest from Blog Section */}
      <section className="py-40 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[#FFFEF4] uppercase tracking-[0.5em] text-[10px] font-bold block"
              >
                Nasseej Journal
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                className="text-4xl md:text-6xl font-serif italic reveal-mask"
              >
                {isAr ? 'آخر المقالات' : 'Derniers Articles'}
              </motion.h2>
            </div>
            <Link to="/blog" className="group flex items-center gap-4 text-[#FFFEF4] text-[10px] uppercase tracking-[0.4em] font-bold">
              <span>{isAr ? 'عرض كل المقالات' : 'Voir tout le journal'}</span>
              <div className="w-10 h-px bg-[#C9A24D] group-hover:w-16 transition-all duration-500"></div>
            </Link>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2 }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <motion.div
                key={post.id}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
                }}
              >
                <Link to={`/blog/${post.id}`} className="group block">
                  <div className="aspect-[16/10] overflow-hidden mb-8 bg-zinc-900 relative">
                    <motion.img 
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
                      src={post.image} 
                      alt={post.title[lang]} 
                      className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-[9px] uppercase tracking-widest text-gray-500 font-bold">
                      <span>{post.date}</span>
                      <div className="w-4 h-px bg-gray-800"></div>
                      <span className="text-[#C9A24D]">{post.category[lang]}</span>
                    </div>
                    <h3 className="text-2xl font-serif italic group-hover:text-[#C9A24D] transition-colors duration-500 leading-snug">{post.title[lang]}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 font-serif italic opacity-70">
                      {post.synopsis[lang]}
                    </p>
                    <div className="flex items-center gap-4 text-[#C9A24D] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-[-10px] group-hover:translate-x-0">
                      <span className="text-[9px] uppercase tracking-[0.3em] font-bold">Lire l'article</span>
                      <div className="w-8 h-px bg-[#C9A24D]"></div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-40 px-6 border-t border-white/5 bg-black">
        <div className="max-w-4xl mx-auto">
          <motion.header 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24 space-y-4"
          >
            <span className="text-[#C9A24D] uppercase tracking-[0.6em] text-[10px] font-bold block">Assistance</span>
            <h2 className="text-4xl md:text-6xl font-serif italic reveal-mask">{t('faqTitle')}</h2>
          </motion.header>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } }
                }}
              >
                <AccordionItem 
                  question={faq.q} 
                  answer={faq.a} 
                  isOpen={openFaqIndex === index} 
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)} 
                  lang={lang} 
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-24 text-center"
          >
            <p className="text-gray-500 text-sm font-serif italic mb-8">{isAr ? 'هل لديك أسئلة أخرى؟' : 'D\'autres questions ?'}</p>
            <Link to="/contact" className="inline-block border border-[#C9A24D] text-[#C9A24D] px-12 py-5 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#C9A24D] hover:text-black transition-all">
              {isAr ? 'اتصل بنا' : 'Contactez un expert'}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
