
import React, { useMemo, useEffect, useState, useCallback, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../constants';
import { Language, Product, Review } from '../types';
import { translations } from '../translations';
import '@google/model-viewer';

const StarRating: React.FC<{ 
  rating: number; 
  interactive?: boolean; 
  onRatingChange?: (r: number) => void;
  size?: 'sm' | 'md' | 'lg';
}> = ({ rating, interactive = false, onRatingChange, size = 'sm' }) => {
  const [hoverRating, setHoverRating] = useState(0);
  const stars = [1, 2, 3, 4, 5];

  const getSizeClass = () => {
    switch(size) {
      case 'lg': return 'w-6 h-6';
      case 'md': return 'w-5 h-5';
      default: return 'w-4 h-4';
    }
  };

  return (
    <div className="flex items-center gap-1">
      {stars.map((s) => (
        <button
          key={s}
          type="button"
          disabled={!interactive}
          onMouseEnter={() => interactive && setHoverRating(s)}
          onMouseLeave={() => interactive && setHoverRating(0)}
          onClick={() => interactive && onRatingChange?.(s)}
          className={`${interactive ? 'cursor-pointer' : 'cursor-default'} transition-all duration-300`}
        >
          <svg
            className={`${getSizeClass()} ${
              (hoverRating || rating) >= s ? 'text-[#C9A24D] fill-[#C9A24D]' : 'text-zinc-800'
            } transition-colors duration-300`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      ))}
    </div>
  );
};

const ProductDetail: React.FC<{ lang: Language }> = ({ lang }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const t = (key: string) => translations[key]?.[lang] || key;
  const isAr = lang === 'ar';

  const [quantity, setQuantity] = useState(1);

  const product = useMemo(() => PRODUCTS.find(p => p.id === id), [id]);

  const [reviews, setReviews] = useState<Review[]>([]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }, [reviews]);

  const productImages = useMemo(() => {
    if (!product) return [];
    return product.images && product.images.length > 0 ? product.images : [product.image];
  }, [product]);

  const variants = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(p => 
      p.collection?.fr === product.collection?.fr
    );
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(p => 
      (p.category.fr === product.category.fr || p.collection?.fr === product.collection?.fr) && 
      p.id !== product.id
    ).slice(0, 8);
  }, [product]);

  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Load reviews from localStorage
  useEffect(() => {
    if (!id) return;
    const stored = localStorage.getItem(`reviews_${id}`);
    if (stored) {
      setReviews(JSON.parse(stored));
    } else {
      const mockReviews: Review[] = [
        { 
          id: 'mock-1', 
          productId: id, 
          userName: 'Salim B.', 
          rating: 5, 
          comment: isAr ? 'نسيج مذهل وتجربة استثنائية.' : 'Textile exceptionnel et service irréprochable.', 
          date: '2024-03-15' 
        },
        { 
          id: 'mock-2', 
          productId: id, 
          userName: 'Elena R.', 
          rating: 4, 
          comment: isAr ? 'جمال الخيوط يفوق التوقعات.' : 'La finesse du jacquard est incroyable en vrai.', 
          date: '2024-02-10' 
        }
      ];
      setReviews(mockReviews);
    }
  }, [id, isAr]);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isModalZoomed, setIsModalZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [modalMousePos, setModalMousePos] = useState({ x: 50, y: 50 });
  const [shareSuccess, setShareSuccess] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isGeneratingCard, setIsGeneratingCard] = useState(false);
  const [cardSuccess, setCardSuccess] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'image' | '3d'>('image');
  
  const modalImageContainerRef = useRef<HTMLDivElement>(null);
  const shareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentImageIndex(0); 
  }, [id]);

  const handleNext = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
    setIsModalZoomed(false);
  }, [productImages.length]);

  const handlePrev = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
    setIsModalZoomed(false);
  }, [productImages.length]);

  // Handle outside click for share menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (shareRef.current && !shareRef.current.contains(event.target as Node)) {
        setIsShareOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFullScreen) {
        if (e.key === 'Escape') {
          setIsFullScreen(false);
          setIsModalZoomed(false);
        }
      }
      if (e.key === 'ArrowRight') isAr ? handlePrev() : handleNext();
      if (e.key === 'ArrowLeft') isAr ? handleNext() : handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, isAr, isFullScreen]);

  useEffect(() => {
    if (isFullScreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isFullScreen]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    setIsSubmittingReview(true);
    
    setTimeout(() => {
      const reviewToAdd: Review = {
        id: Date.now().toString(),
        productId: id!,
        userName: newReview.name,
        rating: newReview.rating,
        comment: newReview.comment,
        date: new Date().toISOString().split('T')[0]
      };

      const updatedReviews = [reviewToAdd, ...reviews];
      setReviews(updatedReviews);
      localStorage.setItem(`reviews_${id}`, JSON.stringify(updatedReviews));
      
      setNewReview({ name: '', rating: 5, comment: '' });
      setIsSubmittingReview(false);
      setReviewSuccess(true);
      setTimeout(() => setReviewSuccess(false), 5000);
    }, 800);
  };

  const generateStoryCard = async () => {
    if (!product || isGeneratingCard) return;
    setIsGeneratingCard(true);

    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 9:16 Instagram Story Dimensions
      canvas.width = 1080;
      canvas.height = 1920;

      // Fill background (Black Luxury)
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Load Product Image
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = product.image;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      // Draw Product Image (weighted to top)
      const scale = Math.max(canvas.width / img.width, (canvas.height * 0.65) / img.height);
      const x = (canvas.width - img.width * scale) / 2;
      const y = 0;
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

      // Gradient Fade Overlay
      const gradient = ctx.createLinearGradient(0, canvas.height * 0.4, 0, canvas.height * 0.7);
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(1, '#000000');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, canvas.height * 0.4, canvas.width, canvas.height * 0.3);

      // Branding: NASSEEJ
      ctx.fillStyle = '#C9A24D';
      ctx.font = '300 48px "Poppins"';
      ctx.textAlign = 'center';
      ctx.letterSpacing = '12px';
      ctx.fillText('NASSEEJ', canvas.width / 2, canvas.height * 0.72);

      // Separator Line
      ctx.strokeStyle = '#C9A24D';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2 - 60, canvas.height * 0.75);
      ctx.lineTo(canvas.width / 2 + 60, canvas.height * 0.75);
      ctx.stroke();

      // Product Name
      ctx.fillStyle = '#FFFEF4';
      ctx.font = 'italic 300 90px "Poppins"';
      ctx.letterSpacing = '1px';
      ctx.fillText(product.name[lang], canvas.width / 2, canvas.height * 0.82);

      // Product Category
      ctx.fillStyle = '#666666';
      ctx.font = '300 32px "Poppins"';
      ctx.letterSpacing = '6px';
      ctx.fillText(product.category[lang].toUpperCase(), canvas.width / 2, canvas.height * 0.86);

      // Price
      ctx.fillStyle = '#C9A24D';
      ctx.font = '300 70px "Poppins"';
      ctx.fillText(`${product.pricePerMeter.toLocaleString()} DA / m²`, canvas.width / 2, canvas.height * 0.92);

      // Footer
      ctx.fillStyle = '#333333';
      ctx.font = '300 24px "Poppins"';
      ctx.letterSpacing = '4px';
      ctx.fillText('NASSEEJ.DZ', canvas.width / 2, canvas.height * 0.96);

      // Copy to Clipboard
      canvas.toBlob(async (blob) => {
        if (blob) {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({
                'image/png': blob
              })
            ]);
            setCardSuccess(true);
            setTimeout(() => setCardSuccess(false), 3000);
          } catch (err) {
            console.error('Clipboard Card copy failed:', err);
            // Fallback: Open in new window if clipboard restricted
            const dataUrl = canvas.toDataURL('image/png');
            window.open(dataUrl);
          }
        }
      }, 'image/png');

    } catch (err) {
      console.error('Story generation error:', err);
    } finally {
      setIsGeneratingCard(false);
      setIsShareOpen(false);
    }
  };

  if (!product) {
    return (
      <div className="py-40 text-center animate-fade-in bg-black">
        <h1 className="text-4xl font-sans font-light mb-8 text-[#FFFEF4] italic">Produit introuvable</h1>
        <Link to="/products" className="text-[#FFFEF4] uppercase tracking-widest text-xs border-b border-[#C9A24D] pb-1">
          {isAr ? 'العودة إلى الكتالوج' : 'Retour au catalogue'}
        </Link>
      </div>
    );
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setMousePos({ x, y });
  };

  const handleModalMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isModalZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setModalMousePos({ x, y });
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 3000);
      setIsShareOpen(false);
    } catch (err) {
      console.error('Clipboard failed:', err);
    }
  };

  const getStockColor = (status: string) => {
    switch (status) {
      case 'in-stock': return 'text-emerald-500';
      case 'low-stock': return 'text-amber-500';
      case 'out-of-stock': return 'text-rose-500';
      default: return 'text-gray-500';
    }
  };

  const getStockDotColor = (status: string) => {
    switch (status) {
      case 'in-stock': return 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]';
      case 'low-stock': return 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]';
      case 'out-of-stock': return 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]';
      default: return 'bg-gray-500';
    }
  };

  const getStockLabel = (status: string) => {
    switch (status) {
      case 'in-stock': return t('stockIn');
      case 'low-stock': return t('stockLow');
      case 'out-of-stock': return t('stockOut');
      default: return '';
    }
  };

  const faqs = [
    {
      question: isAr ? 'كيف أعتني بهذا النسيج؟' : 'Comment entretenir ce tissu ?',
      answer: isAr 
        ? 'نوصي بالتنظيف الجاف الاحترافي لمعظم أقمشة الجاكار والساتان لدينا للحفاظ على بريق الخيوط وهيكل النسيج.' 
        : 'Nous recommandons un nettoyage à sec professionnel pour la majorité de nos tissus jacquard et satin afin de préserver l\'éclat des fils et la structure du tissage.'
    },
    {
      question: isAr ? 'هل تقدمون استشارات منزلية؟' : 'Proposez-vous des consultations à domicile ?',
      answer: isAr 
        ? 'نعم، يمكن لخبرائنا زيارة منزلك لأخذ القياسات الدقيقة وتقديم نصائح مخصصة حول الألوان والأنماط التي تناسب مساحتك.' 
        : 'Oui, nos experts peuvent se déplacer à votre domicile pour prendre des mesures précises et vous conseiller sur les teintes et motifs les plus adaptés à votre espace.'
    },
    {
      question: isAr ? 'ما هي مدة التوصيل؟' : 'Quel est le délai de livraison ?',
      answer: isAr 
        ? 'يستغرق التوصيل عادةً من 3 إلى 7 أيام عمل داخل الجزائر. بالنسبة للطلبات المخصصة، قد تختلف المدة حسب تعقيد العمل.' 
        : 'La livraison prend généralement entre 3 et 7 jours ouvrables en Algérie. Pour les confections sur mesure, le délai peut varier selon la complexité du projet.'
    }
  ];

  const shareOptions = [
    {
      name: 'Facebook',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      action: () => {
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
          '_blank'
        );
        setIsShareOpen(false);
      }
    },
    {
      name: 'Twitter',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      ),
      action: () => {
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(product.name[lang] + ' | NASSEEJ')}`,
          '_blank'
        );
        setIsShareOpen(false);
      }
    },
    {
      name: 'Pinterest',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.966 1.406-5.966s-.359-.72-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.164 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
        </svg>
      ),
      action: () => {
        window.open(
          `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(window.location.href)}&media=${encodeURIComponent(product.image)}&description=${encodeURIComponent(product.name[lang] + ' | NASSEEJ')}`,
          '_blank'
        );
        setIsShareOpen(false);
      }
    },
    {
      name: 'WhatsApp',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      ),
      action: () => {
        window.open(
          `https://wa.me/?text=${encodeURIComponent(product.name[lang] + ' | NASSEEJ ' + window.location.href)}`,
          '_blank'
        );
        setIsShareOpen(false);
      }
    }
  ];

  return (
    <div className="min-h-screen bg-black py-24 px-6 overflow-hidden text-[#FFFEF4]">
      <div className="max-w-[1400px] mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-12 flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-gray-500 font-light animate-fade-in">
          <Link to="/" className="hover:text-[#C9A24D] transition-colors">{t('navHome')}</Link>
          <span className="opacity-30">/</span>
          <Link to="/products" className="hover:text-[#C9A24D] transition-colors">{t('navProducts')}</Link>
          <span className="opacity-30">/</span>
          <span className="text-[#C9A24D]">{product.name[lang]}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start mb-24">
          {/* Visual Showcase - Carousel & Zoom */}
          <div className="lg:col-span-7 lg:sticky lg:top-32 space-y-8 group">
            <div className="flex gap-4 mb-4">
              <button 
                onClick={() => setViewMode('image')}
                className={`px-6 py-2 text-[10px] uppercase tracking-widest font-light border transition-all rounded-none ${viewMode === 'image' ? 'bg-[#C9A24D] text-[#FFFEF4] border-[#C9A24D]' : 'text-gray-500 border-white/10 hover:text-[#FFFEF4]'}`}
              >
                {isAr ? 'صور' : 'Images'}
              </button>
              {product.model3d && (
                <button 
                  onClick={() => setViewMode('3d')}
                  className={`px-6 py-2 text-[10px] uppercase tracking-widest font-light border transition-all rounded-none ${viewMode === '3d' ? 'bg-[#C9A24D] text-[#FFFEF4] border-[#C9A24D]' : 'text-gray-500 border-white/10 hover:text-[#FFFEF4]'}`}
                >
                  {isAr ? 'عرض ثلاثي الأبعاد' : 'Vue 3D'}
                </button>
              )}
            </div>

            {viewMode === 'image' ? (
              <div 
                className="relative aspect-[4/5] bg-black border border-white/5 overflow-hidden cursor-zoom-in group/main rounded-none"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
                onMouseMove={handleMouseMove}
                onClick={() => setIsFullScreen(true)}
              >
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={currentImageIndex}
                    src={productImages[currentImageIndex]} 
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                    className={`w-full h-full object-cover rounded-none transition-transform duration-1000 ${isZoomed ? 'scale-110 opacity-0' : 'scale-100 opacity-100'}`}
                    alt={product.name[lang]} 
                  />
                </AnimatePresence>
                
                {/* High-Res Zoom Layer (Inline Magnifier) */}
                <div 
                  className={`absolute inset-0 pointer-events-none transition-all duration-700 ease-out bg-cover bg-no-repeat ${isZoomed ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
                  style={{ 
                    backgroundImage: `url(${productImages[currentImageIndex]})`,
                    backgroundPosition: `${mousePos.x}% ${mousePos.y}%`,
                    backgroundSize: '250%'
                  }}
                />

                {/* Navigation Arrows */}
                {productImages.length > 1 && (
                  <div className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                      className="w-12 h-12 flex items-center justify-center bg-black/20 backdrop-blur-sm border border-white/10 text-white rounded-none opacity-40 group-hover/main:opacity-100 hover:bg-[#C9A24D] hover:text-[#FFFEF4] transition-all active:scale-90 pointer-events-auto"
                    >
                      <svg className="w-5 h-5 rtl-flip" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleNext(); }}
                      className="w-12 h-12 flex items-center justify-center bg-black/20 backdrop-blur-sm border border-white/10 text-white rounded-none opacity-40 group-hover/main:opacity-100 hover:bg-[#C9A24D] hover:text-[#FFFEF4] transition-all active:scale-90 pointer-events-auto"
                    >
                      <svg className="w-5 h-5 rtl-flip" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                )}
                
                {product.isBestSeller && (
                  <div className="absolute top-8 left-8 bg-[#C9A24D] text-[#FFFEF4] text-[9px] font-light tracking-[0.3em] px-4 py-1.5 shadow-2xl z-10 rounded-none">
                    BEST SELLER
                  </div>
                )}

                {productImages.length > 1 && (
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                    {productImages.map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`h-0.5 transition-all duration-500 ${idx === currentImageIndex ? 'w-8 bg-[#C9A24D]' : 'w-4 bg-white/20'}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="relative aspect-[4/5] bg-black border border-white/5 overflow-hidden rounded-none">
                {/* @ts-ignore */}
                <model-viewer
                  id="product-3d"
                  src={product.model3d}
                  alt="A 3D model of the product"
                  auto-rotate
                  camera-controls
                  ar
                  ar-modes="webxr scene-viewer quick-look"
                  ar-scale="auto"
                  shadow-intensity="1"
                  environment-image="neutral"
                  exposure="1"
                  style={{ width: '100%', height: '100%', backgroundColor: '#000000' }}
                >
                  {/* @ts-ignore */}
                </model-viewer>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
                  <div className="text-[9px] uppercase tracking-widest text-gray-500 font-light bg-black/40 backdrop-blur-md px-4 py-2 rounded-none">
                    {isAr ? 'استخدم الماوس للتدوير والتكبير' : 'Utilisez la souris pour pivoter et zoomer'}
                  </div>
                  <button 
                    onClick={() => {
                      const mv = document.querySelector('#product-3d') as any;
                      if (mv) mv.requestFullscreen();
                    }}
                    className="bg-[#C9A24D] text-black p-2 rounded-none hover:scale-110 transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
            
            {/* Thumbnails */}
            {viewMode === 'image' && (
              <div className="grid grid-cols-5 gap-4">
                {productImages.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`aspect-square bg-black border transition-all duration-500 overflow-hidden group/thumb rounded-none ${idx === currentImageIndex ? 'border-[#C9A24D] scale-105' : 'border-white/5 opacity-40 hover:opacity-100'}`}
                  >
                    <img src={img} className="w-full h-full object-cover group-hover/thumb:scale-110 transition-all duration-700 rounded-none" alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="lg:col-span-5 space-y-16 py-4">
            <header className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-4 text-[#C9A24D] text-[10px] uppercase tracking-[0.5em] font-bold">
                    <span>{product.category[lang]}</span>
                    <span className="w-1.5 h-[1px] bg-white/20"></span>
                    <span className="text-gray-500">{product.collection?.[lang] || 'Signature'}</span>
                  </div>
                  {/* Stock Availability Indicator */}
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${getStockDotColor(product.stockStatus)}`}></span>
                    <span className={`text-[9px] uppercase tracking-[0.2em] font-bold ${getStockColor(product.stockStatus)}`}>
                      {getStockLabel(product.stockStatus)}
                    </span>
                  </div>
                </div>
                
                {/* Enhanced Social Share Dropdown */}
                <div className="relative" ref={shareRef}>
                  <button 
                    onClick={() => setIsShareOpen(!isShareOpen)} 
                    className={`flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] px-6 py-3 border transition-all duration-500 rounded-full group relative overflow-hidden ${
                      isShareOpen ? 'bg-[#C9A24D] border-[#C9A24D] text-black shadow-[0_0_20px_rgba(201,162,77,0.4)]' : 'border-[#C9A24D]/30 text-gray-400 hover:border-[#C9A24D] hover:text-[#C9A24D]'
                    }`}
                  >
                    <span className="relative z-10 font-bold">{t('shareProduct')}</span>
                    <svg className={`w-3.5 h-3.5 relative z-10 transition-transform duration-700 ${isShareOpen ? 'rotate-180' : 'rotate-0'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                    {!isShareOpen && (
                      <div className="absolute inset-0 bg-[#C9A24D] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                    )}
                  </button>

                  {isShareOpen && (
                    <div className="absolute top-full mt-3 right-0 w-48 bg-black/90 backdrop-blur-xl border border-white/10 rounded-sm shadow-2xl z-50 overflow-hidden animate-fade-in origin-top-right">
                      <div className="p-2 space-y-1">
                        {shareOptions.map((opt, i) => (
                          <button
                            key={opt.name}
                            onClick={opt.action}
                            className="w-full flex items-center gap-3 px-4 py-3 text-[10px] uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all text-left group/opt"
                          >
                            <span className="opacity-50 group-hover/opt:opacity-100 group-hover/opt:text-[#C9A24D] transition-all">
                              {opt.icon}
                            </span>
                            {opt.name}
                          </button>
                        ))}
                        <div className="h-px bg-white/5 mx-2 my-1"></div>
                        
                        {/* Instagram Story Card Option */}
                        <button
                          onClick={generateStoryCard}
                          disabled={isGeneratingCard}
                          className={`w-full flex items-center gap-3 px-4 py-3 text-[10px] uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all text-left ${isGeneratingCard ? 'opacity-30' : ''}`}
                        >
                          <span className="opacity-50">📸</span>
                          {isGeneratingCard ? t('generatingCard') : t('storyCardBtn')}
                        </button>

                        <button
                          onClick={handleCopyLink}
                          className="w-full flex items-center gap-3 px-4 py-3 text-[10px] uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all text-left"
                        >
                          <span className="opacity-50">🔗</span>
                          {t('copyLink')}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {(shareSuccess || cardSuccess) && (
                <div className="bg-[#C9A24D]/10 border border-[#C9A24D]/30 py-3 px-6 rounded-sm animate-fade-in flex items-center justify-center gap-3">
                  <span className="text-[#C9A24D]">✓</span>
                  <p className="text-[10px] text-[#C9A24D] uppercase tracking-widest font-bold">
                    {shareSuccess ? t('linkCopied') : t('cardCopied')}
                  </p>
                </div>
              )}
              
              <h1 className="text-5xl md:text-7xl font-serif text-white italic leading-[1.1]">
                {product.name[lang]}
              </h1>

              {reviews.length > 0 && (
                <div className="flex items-center gap-4 animate-fade-in">
                  <StarRating rating={Math.round(averageRating)} />
                  <span className="text-[#C9A24D] text-sm font-serif italic">{averageRating} / 5</span>
                  <span className="text-gray-600 text-[10px] uppercase tracking-widest font-bold">({reviews.length} {isAr ? 'تقييمات' : 'avis'})</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-10">
                <div className="space-y-1">
                  <p className="text-4xl font-serif text-[#C9A24D] tabular-nums">
                    {product.pricePerMeter.toLocaleString()}
                    <span className="text-sm ml-2 text-gray-500 font-sans font-bold uppercase tracking-widest">DA / m²</span>
                  </p>
                </div>

                <div className="hidden sm:block h-10 w-px bg-white/10"></div>

                <div className="flex items-center gap-4">
                  {variants.length > 1 && (
                    <>
                      <span className="text-[9px] uppercase tracking-[0.3em] text-gray-500 font-bold">{isAr ? 'خيارات' : 'Variantes'}</span>
                      <div className="flex gap-3">
                        {variants.map(v => (
                          <button key={v.id} onClick={() => navigate(`/product/${v.id}`)} className={`w-10 h-10 rounded-full border-2 transition-all p-0.5 overflow-hidden ${v.id === product.id ? 'border-[#C9A24D] scale-110' : 'border-white/10 hover:border-white/30'}`}>
                             <img src={v.image} className="w-full h-full object-cover scale-150" alt="" />
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </header>

            <div className="space-y-10">
              <p className="text-gray-400 text-xl leading-relaxed font-serif italic opacity-80 border-l-2 border-[#C9A24D]/20 pl-8">
                {product.description[lang]}
              </p>
              
              <div className="grid grid-cols-2 gap-x-12 gap-y-10 pt-12 border-t border-white/5">
                {[
                  { label: t('filterColor'), value: product.color },
                  { label: t('filterPattern'), value: product.pattern },
                  { label: 'Composition', value: product.type },
                  { label: 'Provenance', value: 'Héritage Ateliers' }
                ].map((spec, i) => (
                  <div key={i} className="group/spec">
                    <h4 className="text-[10px] uppercase tracking-widest text-gray-600 mb-2 font-bold group-hover/spec:text-[#C9A24D] transition-colors">{spec.label}</h4>
                    <p className="text-white text-sm uppercase tracking-[0.2em] font-medium">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

              <div className="pt-8 border-t border-white/5 space-y-6">
                <div className="flex items-center gap-6">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold">{t('quantity')}</span>
                  <div className="flex items-center border border-white/10 bg-white/5 rounded-sm">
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
                </div>

                <div className="flex flex-col sm:flex-row gap-6">
                  <Link to={`/customizer?fabric=${product.id}&quantity=${quantity}`} className="flex-[2] bg-[#C9A24D] text-black text-center py-7 font-bold uppercase tracking-[0.5em] text-[11px] gold-glow transition-all transform hover:scale-[1.03] active:scale-95 shadow-2xl relative overflow-hidden group/btn">
                    <span className="relative z-10">{t('quickViewDesignOwn')}</span>
                  </Link>
                  <button onClick={() => navigate('/calculator', { state: { fabricId: product.id, quantity } })} className="flex-1 border border-white/10 text-white py-7 font-bold uppercase tracking-[0.5em] text-[11px] hover:bg-white hover:text-black transition-all">
                    {t('heroCTA')}
                  </button>
                </div>
              </div>
          </div>
        </div>

        {/* You Might Also Like Section */}
        {relatedProducts.length > 0 && (
          <div className="py-24 border-t border-white/5">
            <header className="flex items-center justify-between mb-12">
              <h2 className="text-2xl md:text-3xl font-serif italic text-white">{t('relatedProductsTitle')}</h2>
              <Link to="/products" className="text-[10px] uppercase tracking-[0.3em] text-[#C9A24D] font-bold border-b border-[#C9A24D]/30 pb-1 hover:border-[#C9A24D] transition-all">
                {isAr ? 'عرض الكل' : 'Voir tout'}
              </Link>
            </header>
            
            <div className="flex overflow-x-auto no-scrollbar gap-8 pb-8 snap-x">
              {relatedProducts.map(rp => (
                <Link 
                  key={rp.id}
                  to={`/product/${rp.id}`}
                  className="min-w-[280px] md:min-w-[320px] snap-start group"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-black border border-white/5 mb-4 relative">
                    <img 
                      src={rp.image} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                      alt={rp.name[lang]} 
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-serif italic text-white group-hover:text-[#C9A24D] transition-colors">{rp.name[lang]}</h3>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">{rp.category[lang]}</p>
                    <p className="text-sm text-[#C9A24D] font-serif tabular-nums">{rp.pricePerMeter.toLocaleString()} DA</p>
                    <div className="overflow-hidden transition-all duration-500 max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100">
                      <p className="text-gray-400 text-[10px] font-serif italic leading-relaxed pt-2 border-t border-white/5 mt-2">
                        {rp.description[lang]}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Section */}
        <div className="max-w-4xl mx-auto py-32 border-t border-white/5">
          <header className="text-center mb-16 space-y-4">
            <span className="text-[#C9A24D] uppercase tracking-[0.5em] text-[10px] font-bold">Livre d'Or</span>
            <h2 className="text-4xl md:text-5xl font-serif italic text-white">{t('reviewsTitle')}</h2>
            <div className="w-12 h-px bg-[#C9A24D] mx-auto opacity-30 mt-6"></div>
          </header>

          <div className="grid lg:grid-cols-12 gap-16">
            {/* Review List */}
            <div className="lg:col-span-7 space-y-10">
              {reviews.length > 0 ? (
                reviews.map((r) => (
                  <div key={r.id} className="space-y-4 animate-fade-in group">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#C9A24D]/10 border border-[#C9A24D]/20 flex items-center justify-center text-[#C9A24D] text-xs font-bold uppercase">
                          {r.userName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="text-white text-sm font-bold uppercase tracking-widest">{r.userName}</h4>
                          <p className="text-[10px] text-gray-600 uppercase tracking-widest font-medium">{r.date}</p>
                        </div>
                      </div>
                      <StarRating rating={r.rating} />
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed italic border-l border-[#C9A24D]/10 pl-6 group-hover:border-[#C9A24D]/30 transition-colors">
                      "{r.comment}"
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-10 italic font-serif text-lg">{t('noReviews')}</p>
              )}
            </div>

            {/* Review Form */}
            <div className="lg:col-span-5">
              <div className="bg-[#050505] border border-white/5 p-8 rounded-sm space-y-8">
                <h3 className="text-xs uppercase tracking-[0.3em] text-[#C9A24D] font-bold mb-4">{isAr ? 'شارك تجربتك' : 'Partager votre expérience'}</h3>
                
                {reviewSuccess && (
                  <div className="bg-[#C9A24D]/10 border border-[#C9A24D]/30 p-4 rounded-sm text-center animate-fade-in">
                    <p className="text-[10px] text-[#C9A24D] uppercase tracking-widest font-bold">{t('reviewSuccess')}</p>
                  </div>
                )}

                <form onSubmit={handleReviewSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-600 block font-bold">{t('reviewName')}</label>
                    <input
                      type="text"
                      required
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      className="w-full bg-black border-b border-white/10 py-3 text-sm focus:outline-none focus:border-[#C9A24D] transition-all text-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-600 block font-bold">{t('reviewRating')}</label>
                    <StarRating interactive rating={newReview.rating} onRatingChange={(r) => setNewReview({ ...newReview, rating: r })} size="md" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-600 block font-bold">{t('reviewComment')}</label>
                    <textarea
                      required
                      rows={4}
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      className="w-full bg-black border border-white/10 p-4 text-sm focus:outline-none focus:border-[#C9A24D] transition-all text-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className={`w-full bg-[#C9A24D] text-black py-4 text-[10px] uppercase tracking-[0.3em] font-bold gold-glow transition-all ${
                      isSubmittingReview ? 'opacity-50 cursor-wait' : 'hover:scale-[1.02] active:scale-95'
                    }`}
                  >
                    {isSubmittingReview ? '...' : t('reviewSubmit')}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto py-32 border-t border-white/5">
          <header className="text-center mb-16 space-y-4">
            <span className="text-[#C9A24D] uppercase tracking-[0.5em] text-[10px] font-bold">Questions Fréquentes</span>
            <h2 className="text-4xl md:text-5xl font-serif italic text-white">{isAr ? 'الأسئلة الشائعة' : 'FAQ'}</h2>
            <div className="w-12 h-px bg-[#C9A24D] mx-auto opacity-30 mt-6"></div>
          </header>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-white/5 bg-[#050505] rounded-sm overflow-hidden">
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left transition-all hover:bg-white/5"
                >
                  <span className="text-sm font-bold uppercase tracking-widest text-white">{faq.question}</span>
                  <svg 
                    className={`w-4 h-4 text-[#C9A24D] transition-transform duration-500 ${openFaqIndex === index ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div 
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    openFaqIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-6 pt-0 text-gray-400 text-sm leading-relaxed italic border-t border-white/5">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Brand Voice Section */}
      <section className="py-32 px-6 bg-black border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <span className="text-[#C9A24D] text-[10px] uppercase tracking-[0.6em] font-bold">L'Art du Détail</span>
            <h2 className="text-4xl md:text-6xl font-serif italic text-white">
              {isAr ? "كل خيط يروي قصة فخامة" : "Chaque fil raconte une histoire de luxe"}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl font-serif italic leading-relaxed"
          >
            {isAr ? "في نسيج، نؤمن أن المنسوجات هي روح المكان. نحن نختار أجود الخيوط ونستخدم تقنيات عريقة لنضمن لك جودة تدوم لأجيال." : "Chez Nasseej, nous croyons que les textiles sont l'âme d'un espace. Nous sélectionnons les fils les plus fins et utilisons des techniques ancestrales pour vous garantir une qualité qui dure des générations."}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="pt-8"
          >
            <Link 
              to="/about"
              className="inline-block border border-[#C9A24D] text-[#C9A24D] px-12 py-5 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#C9A24D] hover:text-black transition-all"
            >
              {isAr ? "اكتشف قصتنا" : "Découvrez notre histoire"}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* High-Fidelity Deep Zoom Modal */}
      {isFullScreen && (
        <div 
          className="fixed inset-0 z-[200] flex flex-col bg-black/98 backdrop-blur-3xl animate-fade-in"
          onClick={() => { setIsFullScreen(false); setIsModalZoomed(false); }}
        >
          {/* Top Bar Navigation */}
          <div className="w-full flex items-center justify-between p-8 z-50 pointer-events-none">
            <div className="pointer-events-auto bg-black/40 backdrop-blur-md px-6 py-3 border border-white/10 rounded-full text-[10px] uppercase tracking-[0.5em] text-white/80 flex items-center gap-4">
              <span className="text-[#C9A24D]">{currentImageIndex + 1} / {productImages.length}</span>
              <span className="w-px h-3 bg-white/20"></span>
              <span className="italic">{product.name[lang]}</span>
            </div>
            
            <div className="flex items-center gap-6 pointer-events-auto">
               <button 
                 onClick={(e) => { e.stopPropagation(); setIsModalZoomed(!isModalZoomed); }}
                 className={`w-14 h-14 flex items-center justify-center rounded-full border transition-all ${isModalZoomed ? 'bg-[#C9A24D] text-black border-[#C9A24D]' : 'bg-white/5 text-white border-white/10 hover:bg-white/10'}`}
                 title={isModalZoomed ? "Reset Zoom" : "Deep Zoom"}
               >
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   {isModalZoomed ? (
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                   ) : (
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
                   )}
                 </svg>
               </button>
               <button 
                 onClick={(e) => { e.stopPropagation(); setIsFullScreen(false); setIsModalZoomed(false); }}
                 className="w-14 h-14 flex items-center justify-center bg-white/5 border border-white/10 text-white rounded-full hover:bg-red-500/20 hover:border-red-500/40 transition-all transform hover:rotate-90"
               >
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               </button>
            </div>
          </div>

          {/* Main Inspection View */}
          <div 
            ref={modalImageContainerRef}
            className={`flex-1 relative flex items-center justify-center overflow-hidden ${isModalZoomed ? 'cursor-move' : 'cursor-zoom-in'}`}
            onMouseMove={handleModalMouseMove}
            onClick={(e) => { e.stopPropagation(); setIsModalZoomed(!isModalZoomed); }}
          >
            <div 
              className="w-full h-full flex items-center justify-center transition-transform duration-[1.2s] ease-[cubic-bezier(0.23,1,0.32,1)] will-change-transform"
              style={{
                transform: isModalZoomed ? 'scale(1)' : 'scale(0.95)'
              }}
            >
              <AnimatePresence mode="wait">
                {isModalZoomed ? (
                  /* The Panning Deep Zoom Layer */
                  <motion.div 
                    key="zoomed"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0 bg-no-repeat bg-contain"
                    style={{
                      backgroundImage: `url(${productImages[currentImageIndex]})`,
                      backgroundPosition: `${modalMousePos.x}% ${modalMousePos.y}%`,
                      backgroundSize: '350%'
                    }}
                  />
                ) : (
                  /* The Standard High-Res Fit View */
                  <motion.img 
                    key={currentImageIndex}
                    src={productImages[currentImageIndex]} 
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.1, y: -20 }}
                    transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                    className="max-w-[90%] max-h-[85vh] object-contain shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/5"
                    alt="" 
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Sidebar Controls in Modal */}
            {!isModalZoomed && (
              <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-12 pointer-events-none">
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  className="pointer-events-auto w-20 h-20 flex items-center justify-center bg-black/40 backdrop-blur-xl border border-white/10 text-white rounded-full hover:bg-[#C9A24D] hover:text-black transition-all transform hover:scale-110 active:scale-90"
                >
                  <svg className="w-8 h-8 rtl-flip" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  className="pointer-events-auto w-20 h-20 flex items-center justify-center bg-black/40 backdrop-blur-xl border border-white/10 text-white rounded-full hover:bg-[#C9A24D] hover:text-black transition-all transform hover:scale-110 active:scale-90"
                >
                  <svg className="w-8 h-8 rtl-flip" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {/* Bottom Tooltip */}
          <div className="p-8 text-center animate-fade-in">
             <p className="text-[10px] uppercase tracking-[0.4em] text-gray-500 font-bold">
               {isModalZoomed ? "Move mouse to inspect weave details" : "Click image to toggle macro inspection"}
             </p>
          </div>
        </div>
      )}
      
      <div className="fixed top-0 right-0 w-[50vw] h-screen bg-[#C9A24D]/5 blur-[150px] -z-10 pointer-events-none"></div>

      <style>{`
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-scale-in {
          animation: scale-in 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;
