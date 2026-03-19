
import React from 'react';
import { motion } from 'motion/react';
import { Language } from '../types';
import { translations } from '../translations';

const BrandIdentity: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === 'ar';
  const t = (key: string) => translations[key]?.[lang] || key;

  const voiceCharacteristics = [
    {
      title: isAr ? 'متطور' : 'Sophistiqué',
      desc: isAr 
        ? 'لغة تعكس الرقي والذكاء، تخاطب العميل الذي يقدر التفاصيل الدقيقة.' 
        : 'Un langage qui reflète le raffinement et l\'intelligence, s\'adressant à une clientèle qui apprécie les détails subtils.',
      example: isAr
        ? '"نحن لا نصنع الستائر فحسب، بل نصيغ الضوء والخصوصية في سيمفونية من القماش."'
        : '"Nous ne créons pas seulement des rideaux, nous sculptons la lumière et l\'intimité dans une symphonie de textile."'
    },
    {
      title: isAr ? 'حرفي' : 'Artisanal',
      desc: isAr 
        ? 'التركيز على اليد التي تصنع، والوقت المستغرق في الإتقان، والقصص وراء كل خيط.' 
        : 'L\'accent mis sur la main qui crée, le temps consacré à la perfection et les histoires derrière chaque fil.',
      example: isAr
        ? '"كل غرزة هي وعد بالديمومة، وكل نمط هو إرث ينتقل عبر الأجيال."'
        : '"Chaque point est une promesse de durabilité, chaque motif un héritage transmis à travers les générations."'
    },
    {
      title: isAr ? 'خالد' : 'Intemporel',
      desc: isAr 
        ? 'تجنب الصيحات العابرة لصالح الجمال الذي يتجاوز الزمن والمكان.' 
        : 'Éviter les tendances passagères au profit d\'une beauté qui transcende le temps et l\'espace.',
      example: isAr
        ? '"تصاميمنا لا تتبع الموضة، بل تخلق معايير الجمال الخاصة بها."'
        : '"Nos designs ne suivent pas la mode, ils créent leurs propres standards de beauté."'
    },
    {
      title: isAr ? 'باذخ' : 'Opulent',
      desc: isAr 
        ? 'الاحتفاء بالفخامة دون خجل، باستخدام أغنى المواد وأكثرها ندرة.' 
        : 'Célébrer le luxe sans complexe, en utilisant les matériaux les plus riches et les plus rares.',
      example: isAr
        ? '"انغمس في ملمس الحرير الإمبراطوري وثقل المخمل الملكي."'
        : '"Immergez-vous dans la texture de la soie impériale et le poids du velours royal."'
    }
  ];

  const moodBoardElements = [
    {
      type: 'Color Palette',
      title: isAr ? 'لوحة الألوان' : 'Palette de Couleurs',
      items: [
        { name: 'Royal Gold', hex: '#C9A24D', desc: isAr ? 'رمز الفخامة والضوء' : 'Symbole de luxe et de lumière' },
        { name: 'Silk Cream', hex: '#FFFEF4', desc: isAr ? 'النقاء والنعومة' : 'Pureté et douceur' },
        { name: 'Midnight Onyx', hex: '#1A1A1A', desc: isAr ? 'العمق والغموض' : 'Profondeur et mystère' },
        { name: 'Imperial Emerald', hex: '#064E3B', desc: isAr ? 'النمو والتراث' : 'Croissance et héritage' }
      ]
    },
    {
      type: 'Textures',
      title: isAr ? 'الأنسجة' : 'Textures',
      images: [
        'https://images.unsplash.com/photo-1584184924103-e310d9dc85fc?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=800'
      ]
    },
    {
      type: 'Materials',
      title: isAr ? 'المواد المكملة' : 'Matériaux Complémentaires',
      items: [
        { name: 'Walnut Wood', desc: isAr ? 'الدفء العضوي' : 'Chaleur organique' },
        { name: 'Brushed Brass', desc: isAr ? 'لمسة عصرية كلاسيكية' : 'Touche moderne classique' },
        { name: 'Carrara Marble', desc: isAr ? 'الصلابة الأنيقة' : 'Solidité élégante' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-[#FFFEF4] overflow-hidden">
      {/* Hero Section - Editorial Style */}
      <section className="relative h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1616486341353-c58333d15acc?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover grayscale"
            alt="Luxury Interior"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
        </div>
        
        <div className="relative z-10 text-center space-y-8 max-w-5xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] uppercase tracking-[0.8em] font-bold text-[#C9A24D]"
          >
            {isAr ? 'الهوية البصرية واللفظية' : 'Identité Visuelle & Verbale'}
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="text-7xl md:text-[12rem] font-serif italic leading-none"
          >
            Nasseej
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.5, duration: 1.5 }}
            className="h-px bg-[#C9A24D]/30 max-w-xs mx-auto"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-lg md:text-2xl font-serif italic text-gray-400 max-w-2xl mx-auto"
          >
            {isAr 
              ? 'تحديد معالم الفخامة من خلال الكلمة والصورة.' 
              : 'Définir les contours du luxe à travers le mot et l\'image.'}
          </motion.p>
        </div>
      </section>

      {/* Brand Voice Guide */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-24 items-start">
          <div className="sticky top-32 space-y-8">
            <h2 className="text-5xl font-serif italic">{isAr ? 'دليل الصوت والنبرة' : 'Guide de Voix & Ton'}</h2>
            <p className="text-gray-500 leading-relaxed max-w-md">
              {isAr 
                ? 'صوتنا هو توقيعنا. إنه ليس مجرد ما نقوله، بل كيف نشعر عملاءنا بالتميز والتقدير.' 
                : 'Notre voix est notre signature. Ce n\'est pas seulement ce que nous disons, mais comment nous faisons en sorte que nos clients se sentent uniques et valorisés.'}
            </p>
          </div>
          
          <div className="space-y-20">
            {voiceCharacteristics.map((char, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6 border-l border-[#C9A24D]/20 pl-8"
              >
                <h3 className="text-2xl font-serif text-[#C9A24D]">{char.title}</h3>
                <p className="text-gray-400 leading-relaxed">{char.desc}</p>
                <div className="bg-white/5 p-6 rounded-sm italic text-sm text-gray-300 border border-white/5">
                  <span className="text-[#C9A24D] block mb-2 text-[10px] uppercase tracking-widest font-bold">Exemple:</span>
                  {char.example}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mood Board Section */}
      <section className="py-32 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24 space-y-4">
            <h2 className="text-5xl font-serif italic">{isAr ? 'لوحة الإلهام البصرية' : 'Mood Board Visuel'}</h2>
            <div className="h-px bg-[#C9A24D]/30 w-24 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Color Palette */}
            <div className="md:col-span-4 space-y-8">
              <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-gray-500">{moodBoardElements[0].title}</h3>
              <div className="space-y-4">
                {moodBoardElements[0].items?.map((color, i) => (
                  <div key={i} className="flex items-center gap-6 group">
                    <div 
                      className="w-16 h-16 rounded-full shadow-2xl border border-white/10 group-hover:scale-110 transition-transform" 
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <div>
                      <p className="text-sm font-bold tracking-widest">{color.name}</p>
                      <p className="text-[10px] text-gray-500 italic">{color.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Textures Grid */}
            <div className="md:col-span-8 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src={moodBoardElements[1].images?.[0]} className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="" />
                <img src={moodBoardElements[1].images?.[1]} className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="" />
              </div>
              <div className="pt-12">
                <img src={moodBoardElements[1].images?.[2]} className="w-full aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="" />
                <div className="mt-8 p-8 border border-[#C9A24D]/20">
                  <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-[#C9A24D] mb-4">{moodBoardElements[2].title}</h3>
                  <ul className="space-y-4">
                    {moodBoardElements[2].items?.map((item, i) => (
                      <li key={i} className="flex flex-col">
                        <span className="text-sm font-bold">{item.name}</span>
                        <span className="text-[10px] text-gray-500 italic">{item.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rationale Section */}
      <section className="py-32 px-6 max-w-4xl mx-auto text-center space-y-12">
        <h2 className="text-4xl font-serif italic">{isAr ? 'فلسفة التصميم' : 'Philosophie de Design'}</h2>
        <div className="space-y-8 text-gray-400 leading-loose font-serif italic text-lg">
          <p>
            {isAr 
              ? 'اختيارنا للذهب والأسود ليس مجرد تفضيل جمالي، بل هو تجسيد للتناقض بين الضوء والظل، بين الحداثة والتراث.' 
              : 'Notre choix de l\'or et du noir n\'est pas une simple préférence esthétique, c\'est l\'incarnation du contraste entre l\'ombre et la lumière, entre la modernité et l\'héritage.'}
          </p>
          <p>
            {isAr 
              ? 'المواد الطبيعية مثل الجوز والرخام تذكرنا بأن الفخامة الحقيقية متجذرة في الأرض، تماماً كما أن منسوجاتنا متجذرة في الطبيعة والحرفية اليدوية.' 
              : 'Les matériaux naturels comme le noyer et le marbre nous rappellent que le vrai luxe est enraciné dans la terre, tout comme nos textiles sont enracinés dans la nature et l\'artisanat manuel.'}
          </p>
        </div>
      </section>
    </div>
  );
};

export default BrandIdentity;
