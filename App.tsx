
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { translations } from './translations';
import { Language } from './types';
import { PRODUCTS } from './constants';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import CurtainCustomizer from './components/CurtainCustomizer';
import Calculator from './components/Calculator';
import InspirationGallery from './pages/InspirationGallery';
import Showroom from './pages/Showroom';
import Blog from './pages/Blog';
import BlogPostDetail from './pages/BlogPostDetail';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import BrandIdentity from './pages/BrandIdentity';
import FloatingChatbot from './components/FloatingChatbot';
import { FirebaseProvider, useAuth } from './components/FirebaseProvider';
import './index.css';

import Logo from './components/Logo';

const SEOWrapper: React.FC<{ lang: Language; children: React.ReactNode }> = ({ lang, children }) => {
  const location = useLocation();
  const t = (key: string) => translations[key]?.[lang] || key;

  useEffect(() => {
    const routeMap: { [key: string]: { title: string; desc: string; keywords: string } } = {
      '/': { title: 'seoHomeTitle', desc: 'seoHomeDesc', keywords: 'seoHomeKeywords' },
      '/about': { title: 'seoAboutTitle', desc: 'seoAboutDesc', keywords: 'seoAboutKeywords' },
      '/products': { title: 'seoProductsTitle', desc: 'seoProductsDesc', keywords: 'seoProductsKeywords' },
      '/calculator': { title: 'seoCalculatorTitle', desc: 'seoCalculatorDesc', keywords: 'seoCalculatorKeywords' },
      '/customizer': { title: 'seoCustomizerTitle', desc: 'seoCustomizerDesc', keywords: 'seoCustomizerKeywords' },
      '/contact': { title: 'seoContactTitle', desc: 'seoContactDesc', keywords: 'seoContactKeywords' },
      '/inspiration': { title: 'seoInspirationTitle', desc: 'seoInspirationDesc', keywords: 'seoInspirationKeywords' },
    };

    const currentRoute = routeMap[location.pathname] || routeMap['/'];
    let title = t(currentRoute.title);
    let description = t(currentRoute.desc);
    let keywords = t(currentRoute.keywords) || t('seoKeywords');

    if (location.pathname.startsWith('/product/')) {
      const productId = location.pathname.split('/').pop();
      const product = PRODUCTS.find(p => p.id === productId);
      if (product) {
        title = `${product.name[lang]} | ${t('navProducts')} | NASSEEJ`;
        description = product.description[lang];
        keywords = `${keywords}, ${product.name[lang]}, ${product.category[lang]}, ${product.type}`;
      }
    }

    if (location.pathname === '/products') {
      const collectionNames = PRODUCTS.map(p => p.name[lang]).slice(0, 8).join(', ');
      const prefix = lang === 'ar' ? 'تشمل مجموعاتنا الحصرية: ' : 'Découvrez nos collections exclusives : ';
      description = `${description} ${prefix}${collectionNames}.`;
    }

    document.title = title;

    const updateMeta = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('description', description);
    updateMeta('keywords', keywords);
    updateMeta('author', 'NASSEEJ Maison de Haute Couture Textile');
    updateMeta('theme-color', '#C9A24D');
    updateMeta('robots', 'index, follow');

    updateMeta('og:title', title, 'property');
    updateMeta('og:description', description, 'property');
    updateMeta('og:type', 'website', 'property');
    updateMeta('og:url', window.location.href, 'property');
    updateMeta('og:image', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200', 'property');
    updateMeta('og:site_name', 'NASSEEJ', 'property');
    updateMeta('og:locale', lang === 'ar' ? 'ar_DZ' : 'fr_FR', 'property');

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.href);

  }, [location, lang, t]);

  return <>{children}</>;
};

const FloatingHub: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = (key: string) => translations[key]?.[lang] || key;
  const isAr = lang === 'ar';
  return (
    <div className={`fixed bottom-48 ${isAr ? 'left-8' : 'right-8'} z-[60] flex flex-col items-center gap-4`}>
      <div className="group relative">
        <div className={`absolute bottom-full mb-4 ${isAr ? 'left-0' : 'right-0'} bg-[#1D1D1D]/80 backdrop-blur-md border border-[#FFFEF4]/30 p-4 min-w-[200px] opacity-0 group-hover:opacity-100 transition-standard pointer-events-none transform translate-y-2 group-hover:translate-y-0 rounded-sm`}>
          <p className="text-[#FFFEF4] text-[10px] uppercase tracking-widest font-bold mb-2">Nasseej</p>
          <p className="text-gray-400 text-xs leading-relaxed italic">{lang === 'ar' ? 'تابعنا على فيسبوك' : 'Suivez-nous sur Facebook.'}</p>
        </div>
        <a href="https://www.facebook.com/nasseej.dz" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-black border border-white/10 text-[#FFFEF4] rounded-full shadow-2xl flex items-center justify-center transition-standard hover:scale-110 active:scale-95 group hover:border-[#FFFEF4]/50">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
        </a>
      </div>
      <div className="group relative">
        <div className={`absolute bottom-full mb-4 ${isAr ? 'left-0' : 'right-0'} bg-[#1D1D1D]/80 backdrop-blur-md border border-[#FFFEF4]/30 p-4 min-w-[200px] opacity-0 group-hover:opacity-100 transition-standard pointer-events-none transform translate-y-2 group-hover:translate-y-0 rounded-sm`}>
          <p className="text-[#FFFEF4] text-[10px] uppercase tracking-widest font-bold mb-2">Instagram</p>
          <p className="text-gray-400 text-xs leading-relaxed italic">{lang === 'ar' ? 'تابع إلهامنا اليومي على إنستغرام' : 'Suivez notre inspiration quotidienne.'}</p>
        </div>
        <a href="https://www.instagram.com/nasseej_print/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-black border border-white/10 text-[#FFFEF4] rounded-full shadow-2xl flex items-center justify-center transition-standard hover:scale-110 active:scale-95 group hover:border-[#FFFEF4]/50">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.412.558.217.957.477 1.377.896.42.42.679.819.896 1.377.164.422.358 1.057.412 2.227.058 1.266.069 1.646.069 4.85s-.011 3.584-.069 4.85c-.054 1.17-.249 1.805-.412 2.227-.217.558-.477.957-.896 1.377-.42.42-.819.679-1.377.896-.422.164-1.057.358-2.227.412-1.266.058-1.646.069-4.85.069s-3.584-.011-4.85-.069c-1.17-.054-1.805-.249-2.227-.412-.558-.217-.957-.477-1.377-.896-.42-.42-.679-.819-.896-1.377-.164-.422-.358-1.057-.412-2.227-.058-1.266-.069-1.646-.069-4.85s.011-3.584.069-4.85c.054-1.17.249-1.805.412-2.227.217-.558.477-.957.896-1.377.42-.42.819-.679 1.377-.896.422-.164 1.057-.358 2.227-.412 1.266-.058 1.646-.069 4.85-.069zM12 0C8.741 0 8.333.014 7.053.072 5.775.132 4.905.332 4.143.627c-.789.306-1.459.717-2.126 1.384S.933 3.354.627 4.143c-.295.762-.495 1.632-.555 2.91C.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.06 1.277.26 2.148.555 2.91.306.788.717 1.459 1.384 2.126s1.384 1.078 2.126 1.384c.762.295 1.632.495 2.91.555 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.277-.06 2.148-.26 2.91-.555.788-.306 1.459-.717 2.126-1.384s1.078-1.384 1.384-2.126c.295-.762.495-1.632.555-2.91.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.06-1.277-.26-2.148-.555-2.91-.306-.788-.717-1.459-1.384-2.126s-1.384-1.078-2.126-1.384c-.762-.295-1.632-.495-2.91-.555C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/></svg>
        </a>
      </div>
    </div>
  );
};

const FloatingWhatsApp: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === 'ar';
  return (
    <a 
      href="https://wa.me/213770433924" 
      target="_blank" 
      rel="noopener noreferrer" 
      className={`fixed bottom-8 ${isAr ? 'left-8' : 'right-8'} z-[100] w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center transition-standard hover:scale-110 active:scale-95 group`}
    >
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
    </a>
  );
};

const Navbar: React.FC<{ lang: Language; setLang: (l: Language) => void }> = ({ lang, setLang }) => {
  const isAr = lang === 'ar';
  const t = (key: string) => translations[key]?.[lang] || key;
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { path: '/', label: t('navHome') },
    { path: '/showroom', label: t('navShowroom') },
    { path: '/inspiration', label: t('navInspiration') },
    { path: '/products', label: t('navProducts') },
    { path: '/customizer', label: t('navCustomizer') },
    { path: '/calculator', label: t('navCalculator') },
    { path: '/about', label: t('navAbout') },
    { path: '/contact', label: t('navContact') },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-1000 ease-[0.23,1,0.32,1] ${
        isScrolled 
          ? 'bg-black/80 backdrop-blur-3xl border-b border-[#C9A24D]/10 h-20 md:h-24' 
          : 'bg-transparent border-b border-transparent h-24 md:h-32'
      }`}>
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="flex items-center gap-4 md:gap-16"
          >
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-all duration-500 transform hover:scale-105 group">
              <Logo className="w-8 h-8 md:w-10 md:h-10 group-hover:rotate-12 transition-transform duration-700" />
              <span className="text-xl md:text-2xl font-serif tracking-[0.3em] text-[#C9A24D]">NASSEEJ</span>
            </Link>
            <div className="hidden xl:flex items-center gap-12">
              {navLinks.map((link, idx) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className={`text-[10px] uppercase tracking-[0.4em] transition-all duration-500 hover:text-[#C9A24D] font-bold relative group ${
                    location.pathname === link.path ? 'text-[#C9A24D]' : 'text-gray-400'
                  }`}
                >
                  {link.label}
                  <motion.span 
                    className="absolute -bottom-2 left-0 h-[1px] bg-[#C9A24D]"
                    initial={false}
                    animate={{ width: location.pathname === link.path ? '100%' : '0%' }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                  />
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C9A24D] transition-all duration-500 group-hover:w-full" />
                </Link>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="flex items-center gap-4 md:gap-8"
          >
            <div className="hidden lg:flex items-center gap-6 mr-4">
              <a href="https://www.facebook.com/nasseej.dz" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-[#C9A24D] transition-all duration-500 hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://www.instagram.com/nasseej_print/" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-[#C9A24D] transition-all duration-500 hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.412.558.217.957.477 1.377.896.42.42.679.819.896 1.377.164.422.358 1.057.412 2.227.058 1.266.069 1.646.069 4.85s-.011 3.584-.069 4.85c-.054 1.17-.249 1.805-.412 2.227-.217.558-.477.957-.896 1.377-.42.42-.819.679-1.377.896-.422.164-1.057.358-2.227.412-1.266.058-1.646.069-4.85.069s-3.584-.011-4.85-.069c-1.17-.054-1.805-.249-2.227-.412-.558-.217-.957-.477-1.377-.896-.42-.42-.679-.819-.896-1.377-.164-.422-.358-1.057-.412-2.227-.058-1.266-.069-1.646-.069-4.85s.011-3.584.069-4.85c.054-1.17.249-1.805.412-2.227.217-.558.477-.957.896-1.377.42-.42.819-.679 1.377-.896.422-.164 1.057-.358 2.227-.412 1.266-.058 1.646-.069 4.85-.069zM12 0C8.741 0 8.333.014 7.053.072 5.775.132 4.905.332 4.143.627c-.789.306-1.459.717-2.126 1.384S.933 3.354.627 4.143c-.295.762-.495 1.632-.555 2.91C.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.06 1.277.26 2.148.555 2.91.306.788.717 1.459 1.384 2.126s1.384 1.078 2.126 1.384c.762.295 1.632.495 2.91.555 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.277-.06 2.148-.26 2.91-.555.788-.306 1.459-.717 2.126-1.384s1.078-1.384 1.384-2.126c.295-.762.495-1.632.555-2.91.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.06-1.277-.26-2.148-.555-2.91-.306-.788-.717-1.459-1.384-2.126s-1.384-1.078-2.126-1.384c-.762-.295-1.632-.495-2.91-.555C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/></svg>
              </a>
            </div>
            <button onClick={() => setLang(isAr ? 'fr' : 'ar')} className="flex items-center gap-2 border border-[#C9A24D]/30 px-3 md:px-6 py-2 md:py-3 text-[9px] md:text-[10px] tracking-[0.3em] font-bold text-[#C9A24D] hover:bg-[#C9A24D] hover:text-black transition-all duration-500 rounded-sm active:scale-90">
              {isAr ? 'FR' : 'AR'}
            </button>
            <Link to="/contact" className="hidden lg:block bg-[#C9A24D] text-black text-[10px] font-bold uppercase tracking-[0.4em] px-12 py-5 transition-all duration-500 hover:scale-105 gold-glow rounded-sm shadow-2xl active:scale-95">
              {isAr ? 'اتصل بنا' : 'Contact'}
            </Link>
            
            {/* Hamburger Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden p-2 text-[#C9A24D] hover:text-white transition-all duration-500"
              aria-label="Toggle Menu"
            >
              <motion.div
                animate={isMenuOpen ? "open" : "closed"}
                className="w-8 h-8 flex flex-col justify-center gap-2"
              >
                <motion.span 
                  variants={{
                    closed: { rotate: 0, y: 0 },
                    open: { rotate: 45, y: 10 }
                  }}
                  className="w-full h-0.5 bg-current" 
                />
                <motion.span 
                  variants={{
                    closed: { opacity: 1, x: 0 },
                    open: { opacity: 0, x: 20 }
                  }}
                  className="w-full h-0.5 bg-current" 
                />
                <motion.span 
                  variants={{
                    closed: { rotate: 0, y: 0 },
                    open: { rotate: -45, y: -10 }
                  }}
                  className="w-full h-0.5 bg-current" 
                />
              </motion.div>
            </button>
          </motion.div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-2xl xl:hidden"
          >
            <div className="absolute top-0 right-0 p-8 h-20 md:h-28 flex items-center justify-end">
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="text-[#C9A24D] hover:text-white transition-standard"
              >
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="h-full flex flex-col items-center justify-center px-6 overflow-y-auto">
              <div className="w-full max-w-sm space-y-12 py-20">
                <div className="space-y-6 flex flex-col items-center">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + idx * 0.1, duration: 0.6 }}
                    >
                      <Link 
                        to={link.path} 
                        className={`text-2xl md:text-4xl font-serif italic text-center transition-all duration-500 ${location.pathname === link.path ? 'text-[#C9A24D]' : 'text-white hover:text-[#C9A24D]/70'}`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="pt-12 border-t border-white/10 flex flex-col items-center gap-8"
                >
                  <Link 
                    to="/contact" 
                    className="w-full bg-[#C9A24D] text-black text-center text-xs font-bold uppercase tracking-[0.4em] py-5 rounded-sm shadow-xl active:scale-95 transition-transform"
                  >
                    {t('navContact')}
                  </Link>
                  <div className="flex gap-8">
                    <a href="https://www.facebook.com/nasseej.dz" target="_blank" rel="noreferrer" className="text-[#C9A24D] p-3 border border-[#C9A24D]/20 rounded-full hover:bg-[#C9A24D] hover:text-black transition-all">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    </a>
                    <a href="https://www.instagram.com/nasseej_print/" target="_blank" rel="noreferrer" className="text-[#C9A24D] p-3 border border-[#C9A24D]/20 rounded-full hover:bg-[#C9A24D] hover:text-black transition-all">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.412.558.217.957.477 1.377.896.42.42.679.819.896 1.377.164.422.358 1.057.412 2.227.058 1.266.069 1.646.069 4.85s-.011 3.584-.069 4.85c-.054 1.17-.249 1.805-.412 2.227-.217.558-.477.957-.896 1.377-.42.42-.819.679-1.377.896-.422.164-1.057.358-2.227.412-1.266.058-1.646.069-4.85.069s-3.584-.011-4.85-.069c-1.17-.054-1.805-.249-2.227-.412-.558-.217-.957-.477-1.377-.896-.42-.42-.679-.819-.896-1.377-.164-.422-.358-1.057-.412-2.227-.058-1.266-.069-1.646-.069-4.85s.011-3.584.069-4.85c.054-1.17.249-1.805.412-2.227.217-.558.477-.957.896-1.377.42-.42.819-.679 1.377-.896.422-.164 1.057-.358 2.227-.412 1.266-.058 1.646-.069 4.85-.069zM12 0C8.741 0 8.333.014 7.053.072 5.775.132 4.905.332 4.143.627c-.789.306-1.459.717-2.126 1.384S.933 3.354.627 4.143c-.295.762-.495 1.632-.555 2.91C.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.06 1.277.26 2.148.555 2.91.306.788.717 1.459 1.384 2.126s1.384 1.078 2.126 1.384c.762.295 1.632.495 2.91.555 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.277-.06 2.148-.26 2.91-.555.788-.306 1.459-.717 2.126-1.384s1.078-1.384 1.384-2.126c.295-.762.495-1.632.555-2.91.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.06-1.277-.26-2.148-.555-2.91-.306-.788-.717-1.459-1.384-2.126s-1.384-1.078-2.126-1.384c-.762-.295-1.632-.495-2.91-.555C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/></svg>
                    </a>
                    <a href="https://wa.me/213770433924" target="_blank" rel="noreferrer" className="text-[#25D366] p-3 border border-[#25D366]/20 rounded-full hover:bg-[#25D366] hover:text-white transition-all">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="will-change-transform will-change-opacity"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('fr');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    // Simulate initial load sequence
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <FirebaseProvider>
      <Router>
        <SEOWrapper lang={lang}>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: isLoaded ? 1 : 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className={`min-h-screen bg-black text-[#FFFEF4] selection:bg-[#C9A24D] selection:text-[#FFFEF4] ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}
          >
            <Navbar lang={lang} setLang={setLang} />
            <main className="pt-20 md:pt-28">
              <PageTransition>
                <Routes>
                  <Route path="/" element={<Home lang={lang} />} />
                  <Route path="/about" element={<About lang={lang} />} />
                  <Route path="/products" element={<Products lang={lang} />} />
                  <Route path="/product/:id" element={<ProductDetail lang={lang} />} />
                  <Route path="/contact" element={<Contact lang={lang} />} />
                  <Route path="/customizer" element={<CurtainCustomizer lang={lang} />} />
                  <Route path="/calculator" element={<div className="py-24 px-6"><Calculator lang={lang} /></div>} />
                  <Route path="/inspiration" element={<InspirationGallery lang={lang} />} />
                  <Route path="/showroom" element={<Showroom lang={lang} />} />
                  <Route path="/blog" element={<Blog lang={lang} />} />
                  <Route path="/blog/:id" element={<BlogPostDetail lang={lang} />} />
                  <Route path="/privacy" element={<PrivacyPolicy lang={lang} />} />
                  <Route path="/terms" element={<TermsOfService lang={lang} />} />
                  <Route path="/brand-identity" element={<BrandIdentity lang={lang} />} />
                </Routes>
              </PageTransition>
            </main>
            <FloatingHub lang={lang} />
            <FloatingWhatsApp lang={lang} />
            <FloatingChatbot lang={lang} />
            <footer className="bg-black border-t border-white/5 py-20 md:py-32 px-6">
              <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-20 mb-20 md:mb-28">
                  <div className="md:col-span-2">
                    <h2 className="text-3xl md:text-4xl font-serif tracking-[0.3em] text-[#FFFEF4] mb-8">NASSEEJ</h2>
                    <p className="text-gray-500 max-w-sm leading-loose text-sm font-light mt-6">
                      {lang === 'ar' ? 'تجمع NASSEEJ بين أرقى المنسوجات العالمية وأدق الحرف اليدوية لتقديم تجربة بصرية لا تضاهى. نبتكر الفخامة في كل تفصيل.' : 'NASSEEJ fusionne les textiles les plus raffinés au monde with un artisanat méticuleux pour une expérience visuelle sans pareille. Nous créons le luxe dans chaque détail.'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[#FFFEF4] uppercase tracking-[0.4em] text-[10px] font-bold mb-10">Studio</h4>
                    <ul className="space-y-6 text-sm text-gray-500 font-light">
                      <li><Link to="/products" className="hover:text-[#FFFEF4] transition-standard">Collections</Link></li>
                      <li><Link to="/inspiration" className="hover:text-[#FFFEF4] transition-standard">Inspiration</Link></li>
                      <li><Link to="/brand-identity" className="hover:text-[#FFFEF4] transition-standard">Brand Identity</Link></li>
                      <li><Link to="/customizer" className="hover:text-[#FFFEF4] transition-standard">Customizer</Link></li>
                      <li><Link to="/calculator" className="hover:text-[#FFFEF4] transition-standard">Calculator</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[#FFFEF4] uppercase tracking-[0.4em] text-[10px] font-bold mb-10">Social</h4>
                    <ul className="space-y-6 text-sm text-gray-500 font-light">
                      <li><a href="https://www.facebook.com/nasseej.dz" target="_blank" rel="noreferrer" className="hover:text-[#FFFEF4] transition-standard">Nasseej (Facebook)</a></li>
                      <li><a href="https://www.instagram.com/nasseej_print/" target="_blank" rel="noreferrer" className="hover:text-[#FFFEF4] transition-standard">Instagram</a></li>
                      <li><a href="https://wa.me/213770433924" target="_blank" rel="noreferrer" className="hover:text-[#FFFEF4] transition-standard">WhatsApp Business</a></li>
                    </ul>
                  </div>
                </div>
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between gap-8 text-[10px] uppercase tracking-[0.3em] text-gray-600 font-medium">
                  <p>{translations.footerRights[lang]}</p>
                  <div className="flex gap-10">
                    <Link to="/privacy" className="hover:text-white transition-standard">Privacy Policy</Link>
                    <Link to="/terms" className="hover:text-white transition-standard">Terms of Luxury Service</Link>
                  </div>
                </div>
              </div>
            </footer>
          </motion.div>
        </SEOWrapper>
      </Router>
    </FirebaseProvider>
  );
};

export default App;
