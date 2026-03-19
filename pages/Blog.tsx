
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Language } from '../types';
import { BLOG_POSTS } from '../constants';
import { translations } from '../translations';
import { motion } from 'motion/react';

interface BlogProps {
  lang: Language;
}

const Blog: React.FC<BlogProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const isAr = lang === 'ar';
  const t = (key: string) => translations[key]?.[lang] || key;

  const categories = ['All', 'Conseils Deco', 'Tendances', 'Éducation', 'DIY', 'Showcase'];

  const filteredPosts = activeCategory === 'All' 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(post => post.category === activeCategory);

  return (
    <div className="bg-black text-[#FFFEF4] min-h-screen py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[#FFFEF4] uppercase tracking-[0.5em] text-xs mb-4"
          >
            Nasseej Journal
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-sans font-light mb-6 text-[#FFFEF4]"
          >
            {isAr ? 'مدونة نسيج' : 'Le Journal Nasseej'}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 font-sans font-light italic max-w-2xl mx-auto text-lg opacity-80"
          >
            {isAr ? 'استلهم من أحدث صيحات الديكور، نصائح الخبراء، وقصص تحول المنازل.' : 'Inspiration, conseils d\'experts et tendances pour sublimer votre intérieur.'}
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-[10px] uppercase tracking-[0.2em] border transition-standard rounded-none ${
                activeCategory === cat 
                  ? 'bg-[#C9A24D] text-[#FFFEF4] border-[#C9A24D]' 
                  : 'bg-transparent text-gray-500 border-white/10 hover:border-[#C9A24D]/50 hover:text-[#FFFEF4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div 
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3
              }
            }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {filteredPosts.map((post) => (
            <motion.article 
              key={post.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } }
              }}
              className="group"
            >
              <Link to={`/blog/${post.id}`}>
                <div className="relative aspect-[16/10] overflow-hidden mb-6 bg-zinc-900 rounded-none">
                  <motion.img 
                    src={post.image} 
                    alt={post.title[lang]} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 rounded-none"
                    referrerPolicy="no-referrer"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 border border-[#C9A24D]/30 text-[8px] uppercase tracking-widest text-[#FFFEF4] rounded-none z-10">
                    {post.category}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-[9px] uppercase tracking-widest text-gray-500">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 bg-[#C9A24D] rounded-none"></span>
                    <span>{post.readTime} MIN READ</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-sans font-light group-hover:text-[#C9A24D] transition-standard leading-tight text-[#FFFEF4]">
                    {post.title[lang]}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 font-sans font-light opacity-80 group-hover:opacity-100 transition-opacity">
                    {post.synopsis[lang]}
                  </p>
                  <div className="pt-4 flex items-center gap-2 text-[#C9A24D] text-[10px] uppercase tracking-[0.2em] font-light group-hover:gap-4 transition-all">
                    {isAr ? 'اقرأ المزيد' : 'Lire la suite'}
                    <span className={isAr ? 'rotate-180' : ''}>→</span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Blog;
