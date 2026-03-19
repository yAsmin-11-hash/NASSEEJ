
import { Product, HeadingStyle, InspirationItem, BlogPost } from './types';

export const COLORS = {
  primary: '#C9A24D',
  accent: '#FFFEF4',
  background: '#000000',
  link: '#A68238',
  black: '#000000',
  white: '#FFFFFF',
};

// Map all uploaded assets
export const ASSETS = {
  blackFeather: 'input_file_0.png',
  pinkGeo: 'input_file_1.png',
  blueGeo: 'input_file_3.png',
  beigeTribal: 'input_file_4.png',
  navyGold: 'input_file_5.png',
  redTribal: 'input_file_6.png',
  lavenderFeather: 'input_file_7.png',
};

export const REAL_IMAGE_PATH = ASSETS.blackFeather;

export const PRODUCTS: Product[] = [
  {
    id: 'feather-noir',
    name: { fr: 'Héritage Plume Noir', ar: 'تراث الريشة السوداء' },
    category: { fr: 'Rideaux & Salon', ar: 'ستائر وصالون' },
    collection: { fr: 'Édition Nocturne', ar: 'إصدار ليلي' },
    description: { fr: 'Un satin jacquard majestueux aux reflets argentés. Le motif plume noir apporte une profondeur dramatique à votre salon.', ar: 'ساتان جاكار مهيب بلمسات فضية. نقشة الريش الأسود تضفي عمقاً درامياً على صالونك.' },
    pricePerMeter: 8500,
    image: 'https://picsum.photos/seed/luxury-curtains-black/1200/800',
    images: ['https://picsum.photos/seed/luxury-curtains-black/1200/800', 'https://picsum.photos/seed/curtain-detail-1/1200/800'],
    type: 'Satin Jacquard',
    color: 'Noir & Argent',
    pattern: 'motif',
    isBestSeller: true,
    stockStatus: 'in-stock',
    model3d: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb'
  },
  {
    id: 'pink-geo',
    name: { fr: 'Géométrie Poudrée', ar: 'الهندسة الوردية' },
    category: { fr: 'Revêtement & Déco', ar: 'تغليف وديكور' },
    collection: { fr: 'Lignes Urbaines', ar: 'خطوط حضرية' },
    description: { fr: 'Lignes graphiques noires sur fond rose poudré. Une fusion audacieuse entre modernité structurée et douceur textile.', ar: 'خطوط جرافيكية سوداء على خلفية وردية بودرة. دمج جريء entre la modernité structurée et la douceur textile.' },
    pricePerMeter: 6200,
    image: 'https://picsum.photos/seed/modern-textile-pink/1200/800',
    images: ['https://picsum.photos/seed/modern-textile-pink/1200/800'],
    type: 'Coton Satiné',
    color: 'Rose Poudré',
    pattern: 'motif',
    isBestSeller: false,
    stockStatus: 'low-stock',
    model3d: 'https://modelviewer.dev/shared-assets/models/Chair.glb'
  },
  {
    id: 'blue-geo',
    name: { fr: 'Azur Structuré', ar: 'الأزرق المهيكل' },
    category: { fr: 'Ensemble Complet', ar: 'طقم كامل' },
    collection: { fr: 'Signature Baba Ali', ar: 'توقيع بابا علي' },
    description: { fr: 'Un ensemble rideaux et jeté coordonné. Le bleu méditerranéen rencontre une grille architecturale contemporaine.', ar: 'طقم ستائر وغطاء متناسق. اللون الأزرق المتوسطي يلتقي مع شبكة معمارية معاصرة.' },
    pricePerMeter: 7400,
    image: 'https://picsum.photos/seed/mediterranean-blue-decor/1200/800',
    images: ['https://picsum.photos/seed/mediterranean-blue-decor/1200/800'],
    type: 'Jacquard Moderne',
    color: 'Bleu Roi',
    pattern: 'motif',
    isBestSeller: true,
    stockStatus: 'in-stock'
  },
  {
    id: 'navy-gold',
    name: { fr: 'Lignée d’Or Nocturne', ar: 'خطوط الذهب الليلية' },
    category: { fr: 'Luxe Minimaliste', ar: 'فخامة بسيطة' },
    collection: { fr: 'Confort Royal', ar: 'راحة ملكية' },
    description: { fr: 'Satin de soie bleu nuit traversé de fils d’or. La quintessence de l’élégance discrète pour les intérieurs de prestige.', ar: 'ساتان حريري بلون أزرق ليلي تتخلله خيوط ذهبية. جوهر الأناقة الهادئة للتصاميم الداخلية المرموقة.' },
    pricePerMeter: 9800,
    image: 'https://picsum.photos/seed/royal-navy-gold/1200/800',
    images: ['https://picsum.photos/seed/royal-navy-gold/1200/800'],
    type: 'Soie & Or',
    color: 'Bleu Nuit',
    pattern: 'motif',
    isBestSeller: true,
    stockStatus: 'in-stock'
  },
  {
    id: 'red-tribal',
    name: { fr: 'Tribal Solaire', ar: 'القبلي الشمسي' },
    category: { fr: 'Textile Ethnique', ar: 'نسيج إثني' },
    collection: { fr: 'Héritage Nomade', ar: 'تراث بدوي' },
    description: { fr: 'Une explosion de couleurs et de motifs traditionnels revisités. Idéal pour un salon chaleureux au caractère affirmé.', ar: 'انفجار من الألوان والنقوش التقليدية المعاد ابتكارها. مثالي لصالون دافئ ذو طابع قوي.' },
    pricePerMeter: 5900,
    image: 'https://picsum.photos/seed/ethnic-red-rug/1200/800',
    images: ['https://picsum.photos/seed/ethnic-red-rug/1200/800'],
    type: 'Tissage Artisanal',
    color: 'Terracotta & Turquoise',
    pattern: 'motif',
    isBestSeller: false,
    stockStatus: 'out-of-stock'
  },
  {
    id: 'lavender-feather',
    name: { fr: 'Symphonie Lavande', ar: 'سيمفونية الخزامى' },
    category: { fr: 'Salon de Prestige', ar: 'صالون فاخر' },
    collection: { fr: 'Édition Plume', ar: 'إصدار الريشة' },
    description: { fr: 'Douceur vaporeuse et motif plume en dégradé de mauves. Une pièce maîtresse qui invite à la sérénité.', ar: 'نعومة بخارية ونقشة ريش بتدرجات اللون البنفسجي. قطعة مركزية تدعو إلى الهدوء.' },
    pricePerMeter: 7800,
    image: 'https://picsum.photos/seed/lavender-luxury-curtain/1200/800',
    images: ['https://picsum.photos/seed/lavender-luxury-curtain/1200/800'],
    type: 'Jacquard Soyeux',
    color: 'Lavande',
    pattern: 'motif',
    isBestSeller: false,
    stockStatus: 'in-stock',
    model3d: 'https://modelviewer.dev/shared-assets/models/shishkebab.glb'
  }
];

export const INSPIRATION_GALLERY: InspirationItem[] = [
  {
    id: 'insp-feather-dark',
    title: { fr: 'Contraste Argenté', ar: 'تباين فضي' },
    image: 'https://picsum.photos/seed/luxury-interior-1/1200/1600',
    roomType: 'living',
    style: 'modern',
    relatedProductIds: ['feather-noir']
  },
  {
    id: 'insp-blue-suite',
    title: { fr: 'Harmonie Bleue', ar: 'تناغم أزرق' },
    image: 'https://picsum.photos/seed/luxury-interior-2/1200/1600',
    roomType: 'living',
    style: 'modern',
    relatedProductIds: ['blue-geo']
  },
  {
    id: 'insp-tribal-warm',
    title: { fr: 'Vibration Nomade', ar: 'اهتزاز بدوي' },
    image: 'https://picsum.photos/seed/luxury-interior-3/1200/1600',
    roomType: 'living',
    style: 'traditional',
    relatedProductIds: ['red-tribal']
  },
  {
    id: 'insp-minimal-gold',
    title: { fr: 'Lignes de Prestige', ar: 'خطوط الهيبة' },
    image: 'https://picsum.photos/seed/luxury-interior-4/1200/1600',
    roomType: 'living',
    style: 'modern',
    relatedProductIds: ['navy-gold']
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'choisir-rideaux-algerie',
    title: { 
      fr: 'Comment choisir les rideaux parfaits pour votre salon algérien ?', 
      ar: 'كيف تختار الستائر المثالية لصالونك الجزائري؟' 
    },
    synopsis: { 
      fr: 'Découvrez nos conseils d\'experts pour marier tradition et modernité dans votre intérieur.', 
      ar: 'اكتشف نصائح خبرائنا للجمع بين الأصالة والحداثة في منزلك.' 
    },
    content: { 
      fr: `
# L'art de choisir ses rideaux en Algérie

Le salon est le cœur de la maison algérienne. C'est là que l'on reçoit, que l'on partage et que l'on affiche son style. Choisir les bons rideaux n'est pas seulement une question d'esthétique, c'est une question d'atmosphère.

## 1. Considérez la lumière naturelle
Dans nos régions ensoleillées, le choix du tissu est crucial. Un **Satin Jacquard** épais protégera votre intimité tout en apportant une touche royale.

## 2. Harmonisez avec votre mobilier
Si vous avez un salon traditionnel (Sedari), optez pour des motifs riches comme notre collection *Héritage*. Pour un style plus moderne, les lignes géométriques sont idéales.

## 3. La longueur compte
Pour un effet luxueux, laissez vos rideaux effleurer le sol. Cela donne une impression de hauteur sous plafond et de grandeur.

**Besoin d'un conseil personnalisé ?** Contactez nos experts via WhatsApp !
      `, 
      ar: `
# فن اختيار الستائر في الجزائر

الصالون هو قلب البيت الجزائري. هو المكان الذي نستقبل فيه الضيوف ونقضي فيه أجمل الأوقات. اختيار الستائر المناسبة ليس مجرد مسألة جمالية، بل هو مسألة جو عام.

## 1. مراعاة الضوء الطبيعي
في مناطقنا المشمسة، اختيار القماش أمر بالغ الأهمية. قماش **ساتان جاكار** سميك سيحمي خصوصيتك ويضفي لمسة ملكية.

## 2. التناغم مع الأثاث
إذا كان لديك صالون تقليدي (سدادي)، اختر نقوشاً غنية مثل مجموعة *تراث*. أما للستايل العصري، فالخطوط الهندسية هي الأنسب.

## 3. الطول مهم جداً
للحصول على تأثير فاخر، اترك الستائر تلامس الأرض قليلاً. هذا يعطي انطباعاً بارتفاع السقف وفخامة المكان.

**هل تحتاج إلى نصيحة مخصصة؟** تواصل مع خبرائنا عبر الواتساب!
      ` 
    },
    image: 'https://picsum.photos/seed/blog-curtains-1/1200/800',
    category: 'Conseils Deco',
    author: 'Yasmine S.',
    date: '2026-03-10',
    readTime: 5,
    keywords: ['rideaux', 'salon algérien', 'décoration', 'luxe']
  },
  {
    id: 'tendances-tapis-2026',
    title: { 
      fr: 'Les tendances tapis 2026 : Entre tradition et modernité.', 
      ar: 'توجهات السجاد لعام 2026: بين التقليد والحداثة' 
    },
    synopsis: { 
      fr: 'Le tapis revient en force comme pièce maîtresse de la décoration intérieure.', 
      ar: 'يعود السجاد بقوة كقطعة أساسية في الديكور الداخلي.' 
    },
    content: { 
      fr: `
# Tapis 2026 : Le retour au textural

Cette année, le tapis ne se contente plus d'être un accessoire, il devient le point focal de la pièce.

## Les matières naturelles
Le retour vers la laine et les fibres naturelles est marqué. On cherche du confort et de la durabilité.

## Motifs Ethniques revisités
Les motifs berbères et tribaux se modernisent avec des palettes de couleurs plus sobres comme le terracotta ou le bleu nuit.

## Superposition
N'ayez pas peur de superposer un petit tapis précieux sur un grand tapis neutre pour créer du relief.
      `, 
      ar: `
# سجاد 2026: العودة إلى الملمس

هذا العام، لم يعد السجاد مجرد إكسسوار، بل أصبح نقطة الارتكاز في الغرفة.

## المواد الطبيعية
هناك عودة قوية نحو الصوف والألياف الطبيعية. نحن نبحث عن الراحة والمتانة.

## النقوش العرقية المتجددة
النقوش البربرية والقبلية تتجدد مع لوحات ألوان أكثر هدوءاً مثل التراكوتا أو الأزرق الليلي.

## التراكم (Layering)
لا تتردد في وضع سجادة صغيرة ثمينة فوق سجادة كبيرة محايدة لخلق عمق في المكان.
      ` 
    },
    image: 'https://picsum.photos/seed/blog-rugs-1/1200/800',
    category: 'Tendances',
    author: 'Amine B.',
    date: '2026-03-08',
    readTime: 4,
    keywords: ['tapis', 'tendances 2026', 'décoration intérieure']
  },
  {
    id: 'art-du-jacquard',
    title: { 
      fr: 'L\'art du Jacquard : Pourquoi c\'est le choix du luxe.', 
      ar: 'فن الجاكار: لماذا هو خيار الفخامة' 
    },
    synopsis: { 
      fr: 'Plongez dans l\'histoire et la technique de ce tissu d\'exception.', 
      ar: 'غص في تاريخ وتقنية هذا القماش الاستثنائي.' 
    },
    content: { 
      fr: `
# Pourquoi choisir le Jacquard ?

Le Jacquard n'est pas une matière, mais une technique de tissage complexe qui permet de créer des motifs directement dans la trame du tissu.

## Une durabilité exceptionnelle
Contrairement aux tissus imprimés, les motifs Jacquard ne s'effacent pas avec le temps.

## Un relief unique
Le jeu de fils crée une texture riche qui capte la lumière de manière sublime. Chez NASSEEJ, nos Jacquards sont sélectionnés parmi les meilleures manufactures.
      `, 
      ar: `
# لماذا نختار الجاكار؟

الجاكار ليس مجرد مادة، بل هو تقنية نسيج معقدة تسمح بخلق النقوش مباشرة داخل خيوط القماش.

## متانة استثنائية
على عكس الأقمشة المطبوعة، نقوش الجاكار لا تتلاشى مع مرور الوقت.

## ملمس فريد
تلاعب الخيوط يخلق نسيجاً غنياً يلتقط الضوء بطريقة رائعة. في نسيج، نختار أقمشة الجاكار من أفضل المصانع.
      ` 
    },
    image: 'https://picsum.photos/seed/blog-jacquard/1200/800',
    category: 'Éducation',
    author: 'Expert Textile',
    date: '2026-03-05',
    readTime: 6,
    keywords: ['jacquard', 'tissu luxe', 'textile']
  },
  {
    id: 'entretien-tissus-luxe',
    title: { 
      fr: 'DIY : Entretenir vos tissus de luxe pour qu\'ils durent une vie.', 
      ar: 'نصائح منزلية: كيف تعتني بأقمشتك الفاخرة لتدوم طويلاً' 
    },
    synopsis: { 
      fr: 'Apprenez les gestes simples pour préserver l\'éclat de vos rideaux et tapis.', 
      ar: 'تعلم حركات بسيطة للحفاظ على بريق ستائرك وسجادك.' 
    },
    content: { 
      fr: `
# Entretenir le luxe au quotidien

Posséder de beaux tissus demande un minimum d'attention. Voici nos secrets de pro.

## Le dépoussiérage régulier
Utilisez un embout brosse souple sur votre aspirateur pour vos rideaux une fois par mois. Cela évite que la poussière ne s'incruste dans les fibres.

## Attention au soleil direct
Même si nos tissus sont traités, une exposition prolongée peut ternir les couleurs. Pensez à doubler vos rideaux les plus précieux.

## Nettoyage à sec
Pour le Jacquard et la soie, privilégiez toujours le nettoyage à sec professionnel. C'est l'assurance de garder la tenue du tissu.
      `, 
      ar: `
# العناية بالفخامة يومياً

امتلاك أقمشة جميلة يتطلب القليل من الاهتمام. إليك أسرارنا المهنية.

## إزالة الغبار بانتظام
استخدم رأس الفرشاة الناعمة في المكنسة الكهربائية لستائرك مرة واحدة في الشهر. هذا يمنع الغبار من التغلغل في الألياف.

## الحذر من الشمس المباشرة
حتى لو كانت أقمشتنا معالجة، فإن التعرض الطويل قد يبهت الألوان. فكر في تبطين ستائرك الأكثر قيمة.

## التنظيف الجاف
بالنسبة للجاكار والحرير، يفضل دائماً التنظيف الجاف الاحترافي. هذا يضمن الحفاظ على قوام القماش.
      ` 
    },
    image: 'https://picsum.photos/seed/blog-care/1200/800',
    category: 'DIY',
    author: 'Atelier Nasseej',
    date: '2026-03-02',
    readTime: 3,
    keywords: ['entretien', 'nettoyage', 'tissu luxe']
  },
  {
    id: 'transformation-appartement-alger',
    title: { 
      fr: 'Transformation : Avant/Après d\'un appartement à Alger avec NASSEEJ.', 
      ar: 'تحول مذهل: قبل وبعد لشقة في الجزائر العاصمة مع نسيج' 
    },
    synopsis: { 
      fr: 'Voyez comment le bon choix de textiles peut radicalement changer une pièce.', 
      ar: 'شاهد كيف يمكن للاختيار الصحيح للمنسوجات أن يغير الغرفة جذرياً.' 
    },
    content: { 
      fr: `
# Une métamorphose textile

Nous avons accompagné Mme Fatima dans la rénovation de son salon à Hydra. Le défi ? Moderniser sans perdre l'âme algérienne.

## Avant
Un salon sombre, des rideaux fatigués et un manque de cohérence visuelle.

## Après
L'installation de notre collection *Signature* en bleu roi a instantanément illuminé la pièce. Le tapis coordonné a apporté la chaleur nécessaire.

> "Je ne reconnais plus mon salon, c'est devenu mon endroit préféré de la maison." - Mme Fatima
      `, 
      ar: `
# تحول نسيجي شامل

رافقنا السيدة فاطمة في تجديد صالونها في حيدرة. التحدي؟ التحديث دون فقدان الروح الجزائرية.

## قبل
صالون مظلم، ستائر قديمة ونقص في التناسق البصري.

## بعد
تركيب مجموعتنا *توقيع* باللون الأزرق الملكي أضاء الغرفة فوراً. السجاد المتناسق أضفى الدفء المطلوب.

> "لم أعد أعرف صالوني، أصبح مكاني المفضل في البيت." - السيدة فاطمة
      ` 
    },
    image: 'https://picsum.photos/seed/blog-transformation/1200/800',
    category: 'Showcase',
    author: 'Design Team',
    date: '2026-02-28',
    readTime: 5,
    keywords: ['transformation', 'avant après', 'décoration algérie']
  }
];

export const HEADING_STYLES: HeadingStyle[] = [
  {
    id: 'eyelet',
    name: { fr: 'Finition Plume Classique', ar: 'تشطيب الريشة الكلاسيكي' },
    image: ASSETS.blackFeather
  },
  {
    id: 'pinch',
    name: { fr: 'Finition Géométrique', ar: 'تشطيب هندسي' },
    image: ASSETS.pinkGeo
  }
];
