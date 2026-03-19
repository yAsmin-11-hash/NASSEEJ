
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Language } from '../types';
import { BLOG_POSTS, PRODUCTS } from '../constants';
import { translations } from '../translations';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

interface BlogPostDetailProps {
  lang: Language;
}

const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ lang }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find(p => p.id === id);
  const isAr = lang === 'ar';

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-[#FFFEF4]">
        <div className="text-center">
          <h1 className="text-4xl font-sans font-light mb-6">Post not found</h1>
          <button 
            onClick={() => navigate('/blog')}
            className="text-[#FFFEF4] uppercase tracking-widest text-xs border border-[#C9A24D] px-8 py-3 hover:bg-[#C9A24D] hover:text-[#FFFEF4] transition-all rounded-none"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="bg-black text-[#FFFEF4] min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
          src={post.image} 
          alt={post.title[lang]} 
          className="w-full h-full object-cover brightness-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="max-w-4xl text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
              className="flex items-center justify-center gap-4 text-[10px] uppercase tracking-[0.4em] text-[#FFFEF4] mb-8"
            >
              <span>{post.category}</span>
              <span className="w-1 h-1 bg-[#C9A24D] rounded-none"></span>
              <span>{post.date}</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
              className="text-4xl md:text-7xl font-sans font-light leading-tight mb-8 text-[#FFFEF4]"
            >
              {post.title[lang]}
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="flex items-center justify-center gap-4 text-gray-400 text-xs italic"
            >
              <span>By {post.author}</span>
              <span>•</span>
              <span>{post.readTime} min read</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
        className="max-w-4xl mx-auto px-6 py-24"
      >
        <div className={`prose prose-invert prose-gold max-w-none ${isAr ? 'font-arabic text-right' : 'font-sans font-light'}`}>
          <div className="markdown-body text-gray-300 leading-loose text-lg opacity-90">
            <ReactMarkdown>{post.content[lang]}</ReactMarkdown>
          </div>
        </div>

        {/* Keywords */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 pt-10 border-t border-white/10"
        >
          <div className="flex flex-wrap gap-3">
            {post.keywords.map(kw => (
              <span key={kw} className="px-4 py-1.5 bg-black border border-white/5 text-[10px] uppercase tracking-widest text-gray-500 rounded-none hover:border-[#C9A24D]/30 transition-colors">
                #{kw}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Share Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-zinc-900/30 p-10 border border-white/5 text-center rounded-none"
        >
          <h3 className="text-[#FFFEF4] uppercase tracking-[0.3em] text-[10px] font-light mb-6">
            {isAr ? 'شارك هذا المقال' : 'Partager cet article'}
          </h3>
          <div className="flex justify-center gap-8">
            {['Facebook', 'Instagram', 'WhatsApp'].map(platform => (
              <button key={platform} className="text-gray-500 hover:text-[#C9A24D] transition-standard uppercase tracking-widest text-[10px]">
                {platform}
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Related Products */}
      <div className="bg-black py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <p className="text-[#FFFEF4] uppercase tracking-[0.4em] text-[10px] mb-4">Curated for you</p>
              <h2 className="text-3xl md:text-4xl font-sans font-light text-[#FFFEF4]">{isAr ? 'منتجات ذات صلة' : 'Produits Recommandés'}</h2>
            </div>
            <Link to="/products" className="text-[#FFFEF4] text-[10px] uppercase tracking-widest border-b border-[#C9A24D]/30 pb-1 hover:border-[#C9A24D] transition-all">
              {isAr ? 'عرض الكل' : 'Voir tout'}
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {relatedProducts.map(product => (
              <Link key={product.id} to={`/product/${product.id}`} className="group">
                <div className="aspect-[4/5] overflow-hidden mb-6 bg-black rounded-none">
                  <img 
                    src={product.image} 
                    alt={product.name[lang]} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 rounded-none"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-sans font-light text-xl mb-2 group-hover:text-[#C9A24D] transition-standard text-[#FFFEF4]">{product.name[lang]}</h4>
                <p className="text-gray-500 text-xs uppercase tracking-widest">{product.pricePerMeter} DA/m²</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="py-20 border-t border-white/5 text-center">
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-4 text-[#FFFEF4] uppercase tracking-[0.3em] text-[10px] font-light hover:gap-6 transition-all"
        >
          <span className={isAr ? 'rotate-180' : ''}>←</span>
          {isAr ? 'العودة إلى المدونة' : 'Retour au Journal'}
        </Link>
      </div>
    </div>
  );
};

export default BlogPostDetail;
