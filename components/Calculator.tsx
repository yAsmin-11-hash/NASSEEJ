
import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { translations } from '../translations';
import { Language } from '../types';
import { PRODUCTS } from '../constants';
import AnimatedNumber from './AnimatedNumber';

interface CalculatorProps {
  lang: Language;
}

const Calculator: React.FC<CalculatorProps> = ({ lang }) => {
  const location = useLocation();
  const t = (key: string) => translations[key]?.[lang] || key;
  const isAr = lang === 'ar';

  const [fabricId, setFabricId] = useState(PRODUCTS[0].id);
  const [width, setWidth] = useState<number | ''>('');
  const [height, setHeight] = useState<number | ''>('');
  const [quantity, setQuantity] = useState(1);
  const [couture, setCouture] = useState(false);
  const [doublure, setDoublure] = useState(false);
  const [total, setTotal] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [isCoping, setIsCoping] = useState(false);

  useEffect(() => {
    const state = location.state as { fabricId?: string; quantity?: number } | null;
    if (state?.fabricId) setFabricId(state.fabricId);
    if (state?.quantity) setQuantity(state.quantity);
  }, [location.state]);

  useEffect(() => {
    const selectedFabric = PRODUCTS.find(p => p.id === fabricId);
    if (!selectedFabric || !width || !height || width <= 0 || height <= 0) {
      setTotal(0);
      return;
    }

    const surface = width * height;
    const surfaceFinale = surface * 1.5; 
    let calculatedTotal = surfaceFinale * selectedFabric.pricePerMeter;

    if (couture) calculatedTotal += 2800; 
    if (doublure) calculatedTotal += 3500; 

    setTotal(Math.round(calculatedTotal * quantity));
  }, [fabricId, width, height, couture, doublure, quantity]);

  const handleDimensionChange = (val: string, setter: (n: number | '') => void) => {
    if (val === '') {
      setter('');
      return;
    }
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setter(Math.max(0, num));
    }
  };

  const getFullMessage = useCallback(() => {
    const selectedFabric = PRODUCTS.find(p => p.id === fabricId);
    const fabricName = selectedFabric?.name[lang] || '';
    const priceMsg = `${t('waPricePrefix')}${total.toLocaleString()} DA`;
    const options = [couture ? t('calcOptionCouture') : '', doublure ? t('calcOptionDoublure') : ''].filter(Boolean).join(', ');
    
    return `${t('waBaseMsg')}\n\n🏆 ${t('calcFabric')}: ${fabricName}\n📐 Dimensions: ${width}m x ${height}m\n🔢 ${t('quantity')}: ${quantity}\n💎 Finitions: ${options || 'Standard Premium'}\n💰 ${priceMsg}\n\n✨ Je souhaite un rendez-vous VIP pour valider les textures.`;
  }, [fabricId, width, height, couture, doublure, total, lang, t, quantity]);

  const handleWhatsAppOrder = () => {
    const phone = "213770433924"; 
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(getFullMessage())}`, '_blank');
  };

  const handleInstagramOrder = async () => {
    if (!total) return;
    const message = getFullMessage();
    
    setIsCoping(true);
    try {
      await navigator.clipboard.writeText(message);
      setShowToast(true);
      setTimeout(() => {
        window.open(`https://ig.me/m/nasseej_print/`, '_blank');
        setIsCoping(false);
        setTimeout(() => setShowToast(false), 5000);
      }, 500);
    } catch (err) {
      console.error("Copy failed", err);
      window.open(`https://ig.me/m/nasseej_print/`, '_blank');
      setIsCoping(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className="bg-black border border-[#C9A24D]/30 p-8 md:p-16 max-w-5xl mx-auto rounded-xl shadow-[0_0_100px_rgba(201,162,77,0.15)] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A24D]/5 blur-[120px] -z-10"></div>
      
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm pointer-events-none"
          >
            <div className="bg-[#C9A24D] text-black px-12 py-10 rounded-sm shadow-[0_30px_90px_rgba(0,0,0,0.8)] flex flex-col items-center gap-6 max-w-md text-center border-2 border-white/20">
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-20 h-20 bg-black/10 rounded-full flex items-center justify-center"
              >
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              </motion.div>
              <div className="space-y-2">
                <p className="font-bold uppercase tracking-[0.3em] text-lg">{t('copySuccess')}</p>
                <p className="text-[10px] uppercase tracking-widest opacity-80 font-bold">{t('pasteHint')}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-serif text-[#C9A24D] mb-6 tracking-tight italic"
        >
          {t('calcTitle')}
        </motion.h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="h-px bg-[#C9A24D]/30 mx-auto mb-6"
        />
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-gray-500 text-xs tracking-[0.4em] uppercase font-bold"
        >
          {t('calcSubtitleAlt')}
        </motion.p>
      </div>
      
          <div className="grid lg:grid-cols-2 gap-20 items-start">
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <label className="block text-[11px] uppercase tracking-[0.5em] text-gray-400 mb-6 font-bold">{t('calcFabric')}</label>
            <div className="grid grid-cols-2 gap-4">
              {PRODUCTS.map((p, idx) => (
                <motion.button
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + idx * 0.05 }}
                  onClick={() => setFabricId(p.id)}
                  className={`relative p-5 border transition-all duration-500 text-left overflow-hidden group ${fabricId === p.id ? 'border-[#C9A24D] bg-[#C9A24D]/10' : 'border-white/5 bg-white/[0.02] hover:border-white/20'}`}
                >
                   <div className="relative z-10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em]">{p.name[lang]}</p>
                    <p className="text-[9px] text-[#C9A24D] mt-1 italic opacity-80">{p.pricePerMeter} DA/m²</p>
                  </div>
                  {fabricId === p.id && (
                    <motion.div 
                      layoutId="activeFabric"
                      className="absolute top-0 right-0 w-8 h-8 bg-[#C9A24D] flex items-center justify-center text-black clip-path-triangle"
                    >
                      <span className="text-[8px] font-bold mt-[-8px] ml-4">✓</span>
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-2 gap-8"
          >
            <div className="space-y-4">
              <label className="block text-[11px] uppercase tracking-[0.5em] text-gray-400 font-bold">{t('calcWidth')}</label>
              <input 
                type="number" 
                placeholder="0.00"
                value={width}
                onChange={(e) => handleDimensionChange(e.target.value, setWidth)}
                className="w-full bg-transparent border-b border-[#C9A24D]/20 py-4 text-4xl font-serif text-white focus:outline-none focus:border-[#C9A24D] transition-all placeholder:opacity-20"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-[11px] uppercase tracking-[0.5em] text-gray-400 font-bold">{t('calcHeight')}</label>
              <input 
                type="number" 
                placeholder="0.00"
                value={height}
                onChange={(e) => handleDimensionChange(e.target.value, setHeight)}
                className="w-full bg-transparent border-b border-[#C9A24D]/20 py-4 text-4xl font-serif text-white focus:outline-none focus:border-[#C9A24D] transition-all placeholder:opacity-20"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="space-y-4 pt-4"
          >
            <label className="block text-[11px] uppercase tracking-[0.5em] text-gray-400 font-bold">{t('quantity')}</label>
            <div className="flex items-center border border-white/10 bg-white/5 rounded-sm w-fit">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 flex items-center justify-center text-white hover:text-[#C9A24D] transition-colors text-xl"
              >
                −
              </button>
              <span className="w-12 h-12 flex items-center justify-center text-white font-serif tabular-nums text-lg border-x border-white/10">
                {quantity}
              </span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 flex items-center justify-center text-white hover:text-[#C9A24D] transition-colors text-xl"
              >
                +
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="space-y-6 pt-8 border-t border-white/5"
          >
            <label className="block text-[11px] uppercase tracking-[0.5em] text-gray-400 font-bold mb-6">{t('calcOptionsTitle')}</label>
            <div className="grid gap-4">
              {[
                { id: 'couture', label: t('calcOptionCouture'), active: couture, toggle: () => setCouture(!couture) },
                { id: 'doublure', label: t('calcOptionDoublure'), active: doublure, toggle: () => setDoublure(!doublure) }
              ].map((opt, idx) => (
                <motion.button
                  key={opt.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + idx * 0.1 }}
                  onClick={opt.toggle}
                  className={`w-full p-6 border text-left flex items-center justify-between group transition-all duration-500 ${opt.active ? 'bg-[#C9A24D]/5 border-[#C9A24D]/40' : 'bg-transparent border-white/5 hover:border-white/10'}`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-6 h-6 border flex items-center justify-center transition-all duration-500 ${opt.active ? 'bg-[#C9A24D] border-[#C9A24D]' : 'border-white/10'}`}>
                      {opt.active && <span className="text-black text-[10px] font-bold">✓</span>}
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em]">{opt.label}</p>
                      <p className="text-[9px] text-[#C9A24D] opacity-60 italic mt-0.5">{t('calcUpsellHint')}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-zinc-900/50 backdrop-blur-md border border-white/5 p-12 flex flex-col items-center justify-center text-center rounded-sm space-y-10 lg:sticky lg:top-32 shadow-3xl group"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#C9A24D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"></div>
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.6em] text-gray-500 font-bold">{t('calcResultLabel')}</p>
            <motion.div 
              key={total}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-6xl md:text-8xl font-serif text-[#C9A24D] tabular-nums"
            >
              <AnimatedNumber 
                value={total} 
                formatter={(val) => Math.floor(val).toLocaleString(lang === 'fr' ? 'fr-FR' : 'ar-DZ')}
              />
              <span className="text-lg ml-3 text-gray-700 font-sans font-bold">DA</span>
            </motion.div>
          </div>
          
          <div className="w-full space-y-6 relative z-10">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleWhatsAppOrder}
              disabled={!total}
              className={`w-full bg-[#C9A24D] text-black font-bold uppercase tracking-[0.5em] py-8 shadow-2xl transition-all transform flex items-center justify-center gap-4 gold-glow ${total ? 'opacity-100' : 'opacity-20 cursor-not-allowed grayscale'}`}
            >
              <span className="text-xl">✨</span> {t('calcAddQuote')}
            </motion.button>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={handleWhatsAppOrder}
                disabled={!total}
                className={`flex-1 font-bold uppercase tracking-[0.3em] py-5 transition-all duration-500 flex items-center justify-center gap-3 text-[10px] bg-white/5 border border-white/10 hover:border-[#25D366] hover:text-[#25D366] ${!total ? 'opacity-20 cursor-not-allowed' : ''}`}
              >
                WhatsApp
              </button>
              <button 
                onClick={handleInstagramOrder}
                disabled={!total || isCoping}
                className={`flex-1 font-bold uppercase tracking-[0.3em] py-5 transition-all duration-500 flex items-center justify-center gap-3 text-[10px] border border-white/10 ${isCoping ? 'bg-[#C9A24D] text-black' : 'bg-white/5 hover:border-white hover:text-black hover:bg-white'} ${!total ? 'opacity-20 cursor-not-allowed' : ''}`}
              >
                {isCoping ? (
                  <span className="flex items-center gap-2 animate-pulse">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                    COPIÉ
                  </span>
                ) : 'Instagram'}
              </button>
            </div>
          </div>
          <p className="text-[11px] text-gray-600 mt-10 uppercase tracking-[0.4em] leading-loose italic">{t('calcNote')}</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Calculator;
