import React, { useState, useMemo } from 'react';
import { Language, InspirationItem, Product } from '../types';
import { INSPIRATION_GALLERY, PRODUCTS } from '../constants';
import { translations } from '../translations';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const InspirationGallery: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = (key: string) => translations[key]?.[lang] || key;
  const isAr = lang === 'ar';

  const [roomFilter, setRoomFilter] = useState<string>('all');
  const [styleFilter, setStyleFilter] = useState<string>('all');
  const [selectedInspiration, setSelectedInspiration] = useState<InspirationItem | null>(null);

  const filteredInspirations = useMemo(() => {
    return INSPIRATION_GALLERY.filter(item => {
      const matchRoom = roomFilter === 'all' || item.roomType === roomFilter;
      const matchStyle = styleFilter === 'all' || item.style === styleFilter;
      return matchRoom && matchStyle;
    });
  }, [roomFilter, styleFilter]);

  const roomTypes = [
    { id: 'living', label: t('roomLiving') },
    { id: 'bedroom', label: t('roomBedroom') },
    { id: 'office', label: t('roomOffice') },
    { id: 'dining', label: t('roomDining') },
  ];

  const styles = [
    { id: 'modern', label: t('styleModern') },
    { id: 'traditional', label: t('styleTraditional') },
    { id: 'bohemian', label: t('styleBohemian') },
  ];

  const getRelatedProducts = (ids: string[]) => {
    return PRODUCTS.filter(p => ids.includes(p.id));
  };

  return (
    <div className="py-24 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-20 space-y-6">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FFFEF4] uppercase tracking-[0.5em] text-xs font-light"
          >
            NASSEEJ Studio Vision
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-5xl md:text-7xl font-sans font-light italic text-[#FFFEF4] leading-tight"
          >
            {t('inspTitle')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-500 font-sans font-light italic max-w-2xl mx-auto text-lg opacity-80"
          >
            {t('inspSubtitle')}
          </motion.p>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-px bg-[#C9A24D] mx-auto mt-10"
          ></motion.div>
        </header>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row gap-8 mb-20 items-center justify-center border-y border-white/5 py-10"
        >
          <div className="flex flex-col sm:flex-row gap-12 items-center">
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500 block text-center md:text-left font-light">{t('inspFilterRoom')}</label>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setRoomFilter('all')}
                  className={`px-5 py-2 text-[9px] uppercase tracking-widest border transition-standard rounded-none ${roomFilter === 'all' ? 'border-[#C9A24D] text-[#FFFEF4] bg-[#C9A24D]/20' : 'border-white/10 text-gray-500 hover:border-white/30'}`}
                >
                  {t('filterAll')}
                </button>
                {roomTypes.map(room => (
                  <button
                    key={room.id}
                    onClick={() => setRoomFilter(room.id)}
                    className={`px-5 py-2 text-[9px] uppercase tracking-widest border transition-standard rounded-none ${roomFilter === room.id ? 'border-[#C9A24D] text-[#FFFEF4] bg-[#C9A24D]/20' : 'border-white/10 text-gray-500 hover:border-white/30'}`}
                  >
                    {room.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-px h-12 bg-white/5 hidden md:block"></div>

            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500 block text-center md:text-left font-light">{t('inspFilterStyle')}</label>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setStyleFilter('all')}
                  className={`px-5 py-2 text-[9px] uppercase tracking-widest border transition-standard rounded-none ${styleFilter === 'all' ? 'border-[#C9A24D] text-[#FFFEF4] bg-[#C9A24D]/20' : 'border-white/10 text-gray-500 hover:border-white/30'}`}
                >
                  {t('filterAll')}
                </button>
                {styles.map(style => (
                  <button
                    key={style.id}
                    onClick={() => setStyleFilter(style.id)}
                    className={`px-5 py-2 text-[9px] uppercase tracking-widest border transition-standard rounded-none ${styleFilter === style.id ? 'border-[#C9A24D] text-[#FFFEF4] bg-[#C9A24D]/20' : 'border-white/10 text-gray-500 hover:border-white/30'}`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Masonry-like Grid */}
        <motion.div 
          layout
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredInspirations.map(item => (
              <motion.div 
                layout
                key={item.id} 
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] } },
                  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } }
                }}
                className="group relative aspect-[4/5] overflow-hidden bg-zinc-900 border border-white/5 cursor-pointer shadow-2xl transition-all duration-700 hover:border-[#C9A24D]/30 rounded-none"
                onClick={() => setSelectedInspiration(item)}
              >
                <motion.img 
                  src={item.image} 
                  alt={item.title[lang]} 
                  loading="lazy" 
                  decoding="async"
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[2s] ease-out"
                  whileHover={{ scale: 1.05 }}
                />
                
                {/* Center Icon Reveal */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 z-10">
                  <div className="w-12 h-12 border border-[#C9A24D]/50 rounded-none flex items-center justify-center bg-black/20 backdrop-blur-sm transform scale-50 group-hover:scale-100 transition-all duration-700">
                    <svg className="w-6 h-6 text-[#FFFEF4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-10 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                  <p className="text-[#FFFEF4] text-[9px] uppercase tracking-[0.5em] font-light mb-4">
                    {t(`room${item.roomType.charAt(0).toUpperCase() + item.roomType.slice(1)}`)} • {t(`style${item.style.charAt(0).toUpperCase() + item.style.slice(1)}`)}
                  </p>
                  <h3 className="text-3xl font-sans font-light text-[#FFFEF4] italic mb-8 leading-tight">{item.title[lang]}</h3>
                  <div className="flex gap-4">
                    <button className="relative overflow-hidden group/btn bg-transparent border border-[#C9A24D] text-[#FFFEF4] text-[9px] font-light uppercase tracking-[0.3em] px-8 py-4 transition-all duration-500 hover:text-[#FFFEF4]">
                      <span className="relative z-10">{t('shopTheLook')}</span>
                      <div className="absolute inset-0 bg-[#C9A24D] transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500 ease-out"></div>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal/Overlay for "Shop the Look" */}
        <AnimatePresence>
          {selectedInspiration && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-6"
              onClick={() => setSelectedInspiration(null)}
            >
              <div className="absolute inset-0 bg-black/95 backdrop-blur-xl"></div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
                className="relative max-w-5xl w-full bg-black border border-white/10 shadow-3xl overflow-hidden rounded-none flex flex-col md:flex-row max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="md:w-2/3 h-64 md:h-auto relative overflow-hidden">
                  <motion.img 
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.2 }}
                    src={selectedInspiration.image} 
                    className="w-full h-full object-cover" 
                    alt="" 
                  />
                </div>
                <div className="md:w-1/3 p-12 flex flex-col justify-between overflow-y-auto">
                  <div>
                    <button 
                      onClick={() => setSelectedInspiration(null)}
                      className="absolute top-6 right-6 text-gray-600 hover:text-white transition-standard"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                    <p className="text-[#FFFEF4] text-[10px] uppercase tracking-[0.5em] font-light mb-6">{t('shopTheLook')}</p>
                    <h2 className="text-4xl font-sans font-light text-[#FFFEF4] italic mb-10 leading-tight">{selectedInspiration.title[lang]}</h2>
                    
                    <div className="space-y-8">
                      {getRelatedProducts(selectedInspiration.relatedProductIds).map((product, idx) => (
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + idx * 0.1 }}
                          key={product.id}
                        >
                          <Link 
                            to={`/product/${product.id}`}
                            onClick={() => setSelectedInspiration(null)}
                            className="flex gap-6 group hover:bg-white/[0.02] p-4 -m-4 transition-standard rounded-none border border-transparent hover:border-white/5"
                          >
                            <div className="w-20 h-20 shrink-0 overflow-hidden border border-white/10 rounded-none">
                              <img src={product.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="" />
                            </div>
                            <div className="flex flex-col justify-center">
                              <h4 className="text-sm font-light uppercase tracking-widest group-hover:text-[#FFFEF4] transition-standard text-[#FFFEF4]">{product.name[lang]}</h4>
                              <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-light">{product.category[lang]}</p>
                              <p className="text-xs text-[#FFFEF4] mt-2 tabular-nums font-light">{product.pricePerMeter} DA</p>
                            </div>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="pt-12 border-t border-white/5 mt-12"
                  >
                     <p className="text-[10px] text-gray-600 uppercase tracking-[0.3em] leading-relaxed italic mb-8 font-light">
                       {isAr 
                         ? 'يتم تنفيذ كل مشروع حصرياً وبدقة متناهية ليناسب رؤيتكم الخاصة.' 
                         : 'Chaque réalisation est conçue exclusivement pour s\'adapter à votre vision unique.'}
                     </p>
                     <Link 
                      to="/calculator"
                      onClick={() => setSelectedInspiration(null)}
                      className="block w-full text-center bg-[#C9A24D] text-[#FFFEF4] py-4 font-light uppercase tracking-[0.3em] text-[10px] transition-all active:scale-95 rounded-none gold-glow"
                     >
                       {t('heroCTA')}
                     </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default InspirationGallery;
