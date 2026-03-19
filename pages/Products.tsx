
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Language, Product } from '../types';
import { PRODUCTS } from '../constants';
import { translations } from '../translations';
import { useNavigate } from 'react-router-dom';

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
        <span className={`text-lg md:text-xl font-serif italic transition-all ${isOpen ? 'text-[#C9A24D]' : 'text-white group-hover:text-[#C9A24D]/80'}`}>
          {question}
        </span>
        <motion.span 
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="text-[#C9A24D]"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className={`text-gray-400 font-serif italic leading-relaxed max-w-3xl pb-8 ${isAr ? 'font-arabic' : ''}`}>
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProductCard: React.FC<{ 
  product: Product; 
  lang: Language; 
  t: (k: string) => string;
  onQuickView: (p: Product) => void;
  onClick: () => void;
}> = ({ product, lang, t, onQuickView, onClick }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
      }}
      className="group cursor-pointer"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
    >
      <motion.div 
        style={{ rotateX, rotateY }}
        className="relative aspect-[3/4] overflow-hidden mb-6 bg-black border border-white/5 transition-colors group-hover:border-[#C9A24D]/30 shadow-2xl"
      >
        <motion.img 
          src={product.image} 
          alt={product.name[lang]} 
          className="w-full h-full object-cover will-change-transform grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="opacity-0 group-hover:opacity-100 transition-all duration-500 text-[10px] uppercase tracking-[0.6em] text-white border border-white/20 px-10 py-5 bg-black/60 backdrop-blur-xl hover:bg-[#C9A24D] hover:text-black hover:border-[#C9A24D] font-bold gold-glow"
            onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
          >
            {t('quickView')}
          </motion.button>
        </div>

        {product.isBestSeller && (
          <div className="absolute top-4 left-4 bg-[#C9A24D] text-black text-[8px] font-bold tracking-widest px-3 py-1 shadow-lg z-10">
            BEST SELLER
          </div>
        )}
      </motion.div>
      
      <div className="space-y-3 px-2">
        <div className="flex justify-between items-start gap-4">
          <h3 className="text-xl font-serif italic group-hover:text-[#C9A24D] transition-colors duration-500">{product.name[lang]}</h3>
          <span className="text-[#C9A24D] font-serif text-lg tabular-nums">{product.pricePerMeter.toLocaleString()} DA</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-px w-8 bg-[#C9A24D]/30 group-hover:w-12 transition-all duration-500"></div>
          <p className="text-gray-500 text-[9px] uppercase tracking-[0.3em] font-bold">
            {product.category[lang]} — {product.color}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Products: React.FC<{ lang: Language }> = ({ lang }) => {
  const navigate = useNavigate();
  const t = (key: string) => translations[key]?.[lang] || key;
  const isAr = lang === 'ar';

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [colorFilter, setCategoryColorFilter] = useState<string>('all');
  const [patternFilter, setPatternFilter] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [quantity, setQuantity] = useState(1);

  const categories = useMemo(() => Array.from(new Set(PRODUCTS.map(p => p.category[lang]))), [lang]);
  const colors = useMemo(() => Array.from(new Set(PRODUCTS.map(p => p.color))), []);
  const patterns = ['uni', 'motif', 'texture'];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchCat = categoryFilter === 'all' || p.category[lang] === categoryFilter;
      const matchColor = colorFilter === 'all' || p.color === colorFilter;
      const matchPattern = patternFilter === 'all' || p.pattern === patternFilter;
      
      const searchLower = searchTerm.toLowerCase();
      const matchSearch = searchTerm === '' || 
        p.name[lang].toLowerCase().includes(searchLower) || 
        p.description[lang].toLowerCase().includes(searchLower);

      return matchCat && matchColor && matchPattern && matchSearch;
    });
  }, [categoryFilter, colorFilter, patternFilter, searchTerm, lang]);

  const alternatives = useMemo(() => {
    if (!selectedProduct) return [];
    return PRODUCTS.filter(p => 
      p.collection?.fr === selectedProduct.collection?.fr && 
      p.id !== selectedProduct.id
    );
  }, [selectedProduct]);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [selectedProduct]);

  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProduct]);

  const handleWhatsAppInquiry = (product: Product) => {
    const fabricName = product.name[lang];
    const msg = `${t('waBaseMsg')}\n\n🏆 Textile : ${fabricName}\n💰 Prix : ${product.pricePerMeter} DA/m²\n\n✨ Je souhaite un devis personnalisé pour ce textile de la collection ${product.collection?.[lang] || 'Signature'}.`;
    window.open(`https://wa.me/213770433924?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const productImages = selectedProduct?.images || (selectedProduct ? [selectedProduct.image] : []);

  const faqs = [
    { q: t('faqFabricCareQ'), a: t('faqFabricCareA') },
    { q: t('faqConsultationQ'), a: t('faqConsultationA') },
    { q: t('faqSamplesQ'), a: t('faqSamplesA') },
    { q: t('faqDeliveryQ'), a: t('faqDeliveryA') },
  ];

  return (
    <div className="py-24 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-24 space-y-6">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#C9A24D] uppercase tracking-[0.8em] text-[10px] font-bold"
          >
            {isAr ? 'كتالوج الأقمشة' : 'Catalogue de Tissus'}
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif italic text-[#FFFEF4] reveal-mask"
          >
            {t('navProducts')}
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            className="h-px bg-[#C9A24D] mx-auto mt-12 opacity-40"
          />
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-24 border-y border-white/5 py-12 space-y-16"
        >
          <div className="relative max-w-2xl mx-auto group">
            <span className={`absolute ${isAr ? 'right-0' : 'left-0'} top-1/2 -translate-y-1/2 text-[#C9A24D] transition-all group-focus-within:scale-110`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input 
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full bg-transparent border-b border-[#C9A24D]/20 py-6 ${isAr ? 'pr-12 pl-12 text-right' : 'pl-12 pr-12'} text-2xl font-serif italic placeholder:text-zinc-700 focus:outline-none focus:border-[#C9A24D] transition-all text-[#FFFEF4]`}
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className={`absolute ${isAr ? 'left-0' : 'right-0'} top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#C9A24D] transition-colors p-2`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-center justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 w-full md:w-auto">
              {[
                { label: t('filterType'), options: categories, setter: setCategoryFilter },
                { label: t('filterColor'), options: colors, setter: setCategoryColorFilter },
                { label: t('filterPattern'), options: patterns, setter: setPatternFilter }
              ].map((filter, idx) => (
                <div key={idx} className="space-y-3">
                  <label className="text-[9px] uppercase tracking-[0.3em] text-gray-500 block font-bold">{filter.label}</label>
                  <select 
                    onChange={(e) => filter.setter(e.target.value)}
                    className="bg-transparent text-xs border-b border-[#C9A24D]/30 py-3 focus:outline-none min-w-[180px] appearance-none cursor-pointer text-[#FFFEF4] font-serif italic"
                  >
                    <option value="all" className="bg-black">{t('filterAll')}</option>
                    {filter.options.map(opt => <option key={opt} value={opt} className="bg-black">{opt}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <p className="text-gray-500 text-[10px] uppercase tracking-[0.4em] font-bold">
              {filteredProducts.length} {t('resultsCount')}
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-24 mb-40"
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard 
                key={product.id}
                product={product}
                lang={lang}
                t={t}
                onQuickView={setSelectedProduct}
                onClick={() => navigate(`/product/${product.id}`)}
              />
            ))
          ) : (
            <div className="col-span-full py-32 text-center space-y-6">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p className="text-gray-500 font-serif italic text-xl">
                {t('noResults')}
              </p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('all');
                  setCategoryColorFilter('all');
                  setPatternFilter('all');
                }}
                className="text-[#C9A24D] text-[10px] uppercase tracking-[0.4em] font-bold border-b border-[#C9A24D]/30 pb-1 hover:border-[#C9A24D] transition-all"
              >
                {isAr ? 'إعادة ضبط الفلاتر' : 'Réinitialiser les filtres'}
              </button>
            </div>
          )}
        </motion.div>

        {/* FAQ Section for Products */}
        <section className="border-t border-white/5 pt-40 mb-40">
          <div className="max-w-4xl mx-auto">
            <motion.header 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-24 space-y-6"
            >
              <span className="text-[#C9A24D] uppercase tracking-[0.6em] text-[10px] font-bold">Studio Aide</span>
              <h2 className="text-4xl md:text-6xl font-serif italic text-[#FFFEF4] reveal-mask">{t('faqTitle')}</h2>
              <div className="w-16 h-px bg-[#C9A24D] mx-auto opacity-30 mt-8"></div>
            </motion.header>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
              }}
              className="space-y-2"
            >
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 }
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
          </div>
        </section>

        {/* Enhanced Quick View Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12"
              onClick={() => setSelectedProduct(null)}
            >
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
              />
              
              <motion.button 
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                className="absolute top-8 right-8 text-[#C9A24D] hover:text-white transition-colors z-10 p-4"
                onClick={() => setSelectedProduct(null)}
              >
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="relative max-w-6xl w-full max-h-[90vh] flex flex-col md:flex-row bg-black shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/10 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex-1 flex flex-col bg-black overflow-hidden relative">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeImageIndex}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute inset-0"
                    >
                      <img 
                        src={productImages[activeImageIndex]} 
                        className="w-full h-full object-cover"
                        alt={selectedProduct.name[lang]} 
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
                  
                  {productImages.length > 1 && (
                    <div className="absolute inset-0 flex items-center justify-between px-8">
                      <button onClick={() => setActiveImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length)} className="w-14 h-14 flex items-center justify-center bg-black/40 backdrop-blur-xl hover:bg-[#C9A24D] hover:text-black transition-all text-white border border-white/10">{isAr ? '→' : '←'}</button>
                      <button onClick={() => setActiveImageIndex((prev) => (prev + 1) % productImages.length)} className="w-14 h-14 flex items-center justify-center bg-black/40 backdrop-blur-xl hover:bg-[#C9A24D] hover:text-black transition-all text-white border border-white/10">{isAr ? '←' : '→'}</button>
                    </div>
                  )}
                </div>
                
                <div className="p-12 md:w-[500px] flex flex-col bg-black overflow-y-auto no-scrollbar border-l border-white/10">
                  <div className="space-y-12">
                    <div className="space-y-6">
                      <p className="text-[#C9A24D] text-[10px] uppercase tracking-[0.6em] font-bold flex items-center gap-4">
                        <span className="w-6 h-px bg-[#C9A24D]"></span>
                        {selectedProduct.category[lang]}
                      </p>
                      <h2 className="text-4xl md:text-5xl font-serif italic text-[#FFFEF4] leading-tight">
                        {selectedProduct.name[lang]}
                      </h2>
                      <div className="flex items-baseline gap-6">
                        <p className="text-[#C9A24D] text-4xl font-serif tabular-nums">
                          {selectedProduct.pricePerMeter.toLocaleString()}
                        </p>
                        <span className="text-[10px] uppercase tracking-[0.4em] text-gray-600 font-bold">DA / m²</span>
                      </div>
                      <div className="w-20 h-px bg-[#C9A24D]/30"></div>
                      <p className="text-gray-400 text-lg leading-relaxed font-serif italic opacity-80">
                        {selectedProduct.description[lang]}
                      </p>
                    </div>
                    
                    <div className="space-y-8">
                      <div className="flex items-center gap-8">
                        <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500 font-bold">{t('quantity')}</span>
                        <div className="flex items-center border border-white/10 bg-white/5">
                          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center text-white hover:text-[#C9A24D] transition-colors text-xl">−</button>
                          <span className="w-12 h-12 flex items-center justify-center text-white font-serif tabular-nums text-lg border-x border-white/10">{quantity}</span>
                          <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center text-white hover:text-[#C9A24D] transition-colors text-xl">+</button>
                        </div>
                      </div>
                      
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleWhatsAppInquiry(selectedProduct)}
                        className="w-full bg-[#C9A24D] text-black py-7 text-[10px] uppercase tracking-[0.6em] font-bold shadow-2xl gold-glow"
                      >
                        {t('calcAddQuote')}
                      </motion.button>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <button onClick={() => navigate(`/customizer?fabric=${selectedProduct.id}&quantity=${quantity}`)} className="w-full border border-white/10 text-white py-5 text-[9px] uppercase tracking-[0.4em] font-bold hover:bg-white hover:text-black transition-all">{t('quickViewDesignOwn')}</button>
                        <button onClick={() => navigate(`/product/${selectedProduct.id}`)} className="w-full border border-white/10 text-white py-5 text-[9px] uppercase tracking-[0.4em] font-bold hover:bg-white hover:text-black transition-all">{t('viewFullDetails')}</button>
                      </div>
                    </div>

                    {alternatives.length > 0 && (
                      <div className="space-y-8 pt-12 border-t border-white/5">
                         <h4 className="text-[10px] uppercase tracking-[0.5em] font-bold text-gray-600">{t('variantsTitle')}</h4>
                         <div className="flex flex-wrap gap-4">
                           {alternatives.map(alt => (
                             <button 
                               key={alt.id}
                               onClick={() => setSelectedProduct(alt)}
                               className="w-16 h-16 border border-white/10 hover:border-[#C9A24D] transition-all duration-500 overflow-hidden bg-black group/alt"
                             >
                               <img src={alt.image} className="w-full h-full object-cover opacity-40 group-hover/alt:opacity-100 group-hover/alt:scale-110 transition-all duration-700" alt="" />
                             </button>
                           ))}
                         </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-20 mt-auto text-center">
                     <p className="text-[9px] text-gray-700 uppercase tracking-[0.5em] italic opacity-60 mb-12">
                        {isAr ? '* تواصل مع خبرائنا لتجربة الخامات ملموساً' : '* Contactez nos experts pour une expérience tactile.'}
                     </p>
                     <button onClick={() => setSelectedProduct(null)} className="w-full text-gray-600 hover:text-[#C9A24D] transition-colors py-4 text-[10px] uppercase tracking-[0.6em] font-bold border-t border-white/5">
                       {t('inspectClose')}
                     </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Products;
