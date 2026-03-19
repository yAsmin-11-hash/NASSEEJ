import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Language, Product, HeadingStyle } from '../types';
import { PRODUCTS, HEADING_STYLES } from '../constants';
import { translations } from '../translations';

interface CustomizerProps {
  lang: Language;
}

const CurtainCustomizer: React.FC<CustomizerProps> = ({ lang }) => {
  const [searchParams] = useSearchParams();
  const t = (key: string) => translations[key]?.[lang] || key;
  const isAr = lang === 'ar';

  const fabrics = PRODUCTS.filter(p => 
    p.category.fr.includes('Rideaux') || 
    p.category.fr.includes('Textiles') || 
    p.category.fr.includes('Voilages') ||
    p.category.fr.includes('Luxe')
  );
  
  const getInitialFabric = () => {
    const fabricId = searchParams.get('fabric');
    if (fabricId) {
      const foundInFiltered = fabrics.find(f => f.id === fabricId);
      if (foundInFiltered) return foundInFiltered;
      const foundInGlobal = PRODUCTS.find(f => f.id === fabricId);
      if (foundInGlobal) return foundInGlobal;
    }
    return fabrics[0] || PRODUCTS[0];
  };

  const [selectedFabric, setSelectedFabric] = useState<Product>(getInitialFabric());
  const [selectedHeading, setSelectedHeading] = useState<HeadingStyle>(HEADING_STYLES[0]);
  const [width, setWidth] = useState<number>(250);
  const [height, setHeight] = useState<number>(280);
  const [quantity, setQuantity] = useState<number>(Number(searchParams.get('quantity')) || 1);

  useEffect(() => {
    const fabricId = searchParams.get('fabric');
    const q = searchParams.get('quantity');
    if (fabricId) {
      const found = PRODUCTS.find(f => f.id === fabricId);
      if (found) setSelectedFabric(found);
    }
    if (q) setQuantity(Number(q));
  }, [searchParams]);

  if (!selectedFabric) return null;

  return (
    <div className="bg-black text-white min-h-screen py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24 space-y-6"
        >
          <p className="text-[#C9A24D] uppercase tracking-[0.8em] text-[10px] font-bold">NASSEEJ Studio Bespoke</p>
          <h1 className="text-5xl md:text-7xl font-serif italic reveal-mask">{t('customTitle')}</h1>
          <p className="text-gray-400 font-serif italic max-w-2xl mx-auto text-xl opacity-70 leading-relaxed">
            {t('customSubtitle')}
          </p>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            className="h-px bg-[#C9A24D] mx-auto mt-12 opacity-40"
          />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-16 md:gap-24 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 space-y-16 order-2 lg:order-1"
          >
            <section className="space-y-8">
              <label className="text-[10px] uppercase tracking-[0.4em] text-[#C9A24D] block border-b border-[#C9A24D]/20 pb-4 font-bold">
                {t('customFabricLabel')}
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {fabrics.map((fabric) => (
                  <motion.button
                    key={fabric.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedFabric(fabric)}
                    className={`relative aspect-square overflow-hidden group border transition-all duration-500 bg-zinc-900 ${
                      selectedFabric.id === fabric.id ? 'border-[#C9A24D] shadow-[0_0_20px_rgba(201,162,77,0.3)]' : 'border-white/5 opacity-40 hover:opacity-100'
                    }`}
                  >
                    <img 
                      src={fabric.image} 
                      alt={fabric.name[lang]} 
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700" 
                    />
                  </motion.button>
                ))}
              </div>
              <motion.div 
                key={selectedFabric.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-zinc-900/50 p-6 border-l-2 border-[#C9A24D] backdrop-blur-xl"
              >
                <p className="text-lg font-serif italic text-[#FFFEF4]">{selectedFabric.name[lang]}</p>
                <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 mt-2 font-bold">{selectedFabric.pricePerMeter} DA/m²</p>
              </motion.div>
            </section>

            <section className="space-y-8">
              <label className="text-[10px] uppercase tracking-[0.4em] text-[#C9A24D] block border-b border-[#C9A24D]/20 pb-4 font-bold">
                {t('customHeadingLabel')}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {HEADING_STYLES.map((style) => (
                  <motion.button
                    key={style.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedHeading(style)}
                    className={`flex items-center gap-6 p-5 border transition-all duration-500 ${
                      selectedHeading.id === style.id 
                        ? 'bg-[#C9A24D]/10 border-[#C9A24D] shadow-[0_0_20px_rgba(201,162,77,0.1)]' 
                        : 'bg-transparent border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="w-14 h-14 shrink-0 overflow-hidden bg-zinc-900 border border-white/5">
                      <img 
                        src={style.image} 
                        alt="" 
                        className="w-full h-full object-cover grayscale brightness-125 opacity-60" 
                      />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.4em] text-left font-bold">{style.name[lang]}</span>
                  </motion.button>
                ))}
              </div>
            </section>

            <section className="space-y-8">
              <label className="text-[10px] uppercase tracking-[0.4em] text-[#C9A24D] block border-b border-[#C9A24D]/20 pb-4 font-bold">
                {t('customDimensionsLabel')}
              </label>
              <div className="grid grid-cols-2 gap-12">
                <div className="space-y-4">
                  <span className="text-[10px] text-gray-500 uppercase tracking-[0.4em] font-bold">{isAr ? 'العرض' : 'Largeur'}</span>
                  <div className="relative group">
                    <input 
                      type="number" 
                      value={width}
                      onChange={(e) => setWidth(Number(e.target.value))}
                      className="w-full bg-transparent border-b border-white/10 py-4 text-3xl font-serif italic focus:outline-none focus:border-[#C9A24D] transition-all text-[#FFFEF4]"
                    />
                    <span className="absolute right-0 bottom-4 text-[10px] text-gray-600 font-bold">CM</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <span className="text-[10px] text-gray-500 uppercase tracking-[0.4em] font-bold">{isAr ? 'الارتفاع' : 'Hauteur'}</span>
                  <div className="relative group">
                    <input 
                      type="number" 
                      value={height}
                      onChange={(e) => setHeight(Number(e.target.value))}
                      className="w-full bg-transparent border-b border-white/10 py-4 text-3xl font-serif italic focus:outline-none focus:border-[#C9A24D] transition-all text-[#FFFEF4]"
                    />
                    <span className="absolute right-0 bottom-4 text-[10px] text-gray-600 font-bold">CM</span>
                  </div>
                </div>
              </div>
            </section>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900/30 p-10 border border-white/5 space-y-10 backdrop-blur-xl"
            >
              <h3 className="text-[10px] uppercase tracking-[0.5em] text-gray-500 font-bold">{t('customSummary')}</h3>
              <div className="space-y-5 text-sm">
                {[
                  { label: "Tissu", val: selectedFabric.name[lang] },
                  { label: "Style", val: selectedHeading.name[lang] },
                  { label: "Dimensions", val: `${width} x ${height} cm` },
                  { label: t('quantity'), val: quantity }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between border-b border-white/5 pb-4">
                    <span className="text-gray-500 font-serif italic">{item.label}</span>
                    <span className="text-[#FFFEF4] font-serif italic">{item.val}</span>
                  </div>
                ))}
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#C9A24D] text-black font-bold uppercase tracking-[0.4em] py-7 text-[10px] gold-glow transition-all shadow-2xl"
              >
                {t('customAddQuote')}
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-7 lg:sticky lg:top-32 order-1 lg:order-2"
          >
            <div className="relative aspect-[16/10] bg-black overflow-hidden group shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5">
              <img 
                src={selectedFabric.image} 
                alt="Bespoke Interior Preview" 
                className="w-full h-full object-cover brightness-[0.3] transition-all duration-[2s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>

              {/* Dynamic Curtain Preview */}
              <div className="absolute inset-0 flex justify-center gap-12 px-20">
                {[1, 2].map((i) => (
                  <motion.div 
                    key={i}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: width / 250 }}
                    transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                    className={`w-[30%] h-full bg-zinc-950 shadow-2xl relative overflow-hidden ${i === 1 ? 'origin-left' : 'origin-right'}`}
                  >
                    <img 
                      src={selectedFabric.image} 
                      className="w-[250%] h-full object-cover brightness-[0.7] grayscale-[0.2]"
                      style={{ 
                        maskImage: `linear-gradient(to ${i === 1 ? 'right' : 'left'}, black 80%, transparent)`,
                        transform: `translateX(${i === 1 ? '-10%' : '-40%'})`
                      }}
                      alt=""
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 mix-blend-multiply"></div>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className={`absolute top-12 ${isAr ? 'left-12' : 'right-12'} bg-black/60 backdrop-blur-2xl border border-[#C9A24D]/30 p-10 min-w-[280px] shadow-2xl`}
              >
                <p className="text-[#C9A24D] text-[10px] uppercase tracking-[0.6em] mb-6 font-bold">{t('customPreviewLabel')}</p>
                <div className="space-y-6">
                  <div>
                    <span className="text-gray-500 text-[9px] uppercase tracking-[0.4em] block mb-2 font-bold">Textile d'Élite</span>
                    <h4 className="font-serif text-xl italic text-[#FFFEF4]">{selectedFabric.name[lang]}</h4>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[9px] uppercase tracking-[0.4em] block mb-2 font-bold">Finition Studio</span>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#FFFEF4] font-bold">{selectedHeading.name[lang]}</p>
                  </div>
                  <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                     <div>
                       <span className="text-gray-500 text-[9px] uppercase tracking-[0.4em] block mb-2 font-bold">Mesures</span>
                       <p className="text-sm tabular-nums text-[#FFFEF4] font-serif italic">{width} x {height} cm</p>
                     </div>
                     <span className="w-3 h-3 bg-[#C9A24D] rounded-full animate-pulse shadow-[0_0_15px_#C9A24D]"></span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CurtainCustomizer;
