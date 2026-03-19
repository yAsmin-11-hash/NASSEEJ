
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { motion } from 'motion/react';

interface TermsOfServiceProps {
  lang: Language;
}

const TermsOfService: React.FC<TermsOfServiceProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const t = (key: string) => translations[key]?.[lang] || key;

  return (
    <div className="bg-black text-white min-h-screen py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-serif mb-6">
            {isAr ? 'شروط الخدمة الفاخرة' : 'Conditions de Service de Luxe'}
          </h1>
          <p className="text-gray-500 uppercase tracking-[0.3em] text-xs">
            {isAr ? 'آخر تحديث: 10 مارس 2026' : 'Dernière mise à jour : 10 Mars 2026'}
          </p>
        </motion.div>

        <div className={`prose prose-invert max-w-none space-y-12 text-gray-300 font-light leading-relaxed ${isAr ? 'text-right font-arabic' : 'font-sans'}`}>
          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '1. قبول الشروط' : '1. Acceptation des Conditions'}
            </h2>
            <p>
              {isAr 
                ? 'باستخدامك لخدمات نسيج (NASSEEJ)، فإنك توافق على الالتزام بشروط الخدمة هذه. نحن نقدم خدمات تصميم وتصنيع المنسوجات الفاخرة المخصصة وفقاً لأعلى المعايير العالمية.' 
                : 'En utilisant les services de NASSEEJ, vous acceptez d\'être lié par ces conditions de service. Nous fournissons des services de conception et de fabrication de textiles de luxe personnalisés selon les normes internationales les plus élevées.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '2. الخدمات المخصصة' : '2. Services Personnalisés'}
            </h2>
            <p>
              {isAr 
                ? 'جميع منتجاتنا المخصصة (مثل الستائر المصممة حسب المقاس) يتم تصنيعها بناءً على المواصفات التي يقدمها العميل. نحن نضمن جودة المواد والحرفية، ولكننا لسنا مسؤولين عن أخطاء القياس المقدمة من قبل العميل.' 
                : 'Tous nos produits personnalisés (tels que les rideaux sur mesure) sont fabriqués selon les spécifications fournies par le client. Nous garantissons la qualité des matériaux et de l\'artisanat, mais nous ne sommes pas responsables des erreurs de mesure fournies par le client.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '3. الطلبات والدفع' : '3. Commandes et Paiement'}
            </h2>
            <p>
              {isAr 
                ? 'يتم تأكيد الطلبات بعد مراجعة المواصفات الفنية والاتفاق على السعر النهائي. قد يتطلب البدء في التنفيذ دفع عربون مقدم. الأسعار المعروضة في الحاسبة هي تقديرية وقد تتغير بناءً على التفاصيل النهائية.' 
                : 'Les commandes sont confirmées après examen des spécifications techniques et accord sur le prix final. Un acompte peut être requis pour commencer l\'exécution. Les prix affichés dans le calculateur sont estimatifs et peuvent changer en fonction des détails finaux.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '4. الملكية الفكرية' : '4. Propriété Intellectuelle'}
            </h2>
            <p>
              {isAr 
                ? 'جميع التصاميم، الصور، والمحتوى الموجود على هذا الموقع هي ملك لشركة نسيج. لا يجوز استخدامها أو إعادة إنتاجها دون إذن كتابي مسبق.' 
                : 'Tous les designs, images et contenus présents sur ce site sont la propriété de NASSEEJ. Ils ne peuvent être utilisés ou reproduits sans autorisation écrite préalable.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '5. الإلغاء والاسترجاع' : '5. Annulation et Retour'}
            </h2>
            <p>
              {isAr 
                ? 'نظراً للطبيعة المخصصة لمنتجاتنا، لا يمكن إلغاء الطلب بعد بدء عملية التصنيع. لا يتم قبول المرتجعات إلا في حالة وجود عيب مصنعي واضح يتم التبليغ عنه خلال 48 ساعة من الاستلام.' 
                : 'En raison de la nature personnalisée de nos produits, une commande ne peut être annulée après le début du processus de fabrication. Les retours ne sont acceptés qu\'en cas de défaut de fabrication manifeste signalé dans les 48 heures suivant la réception.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '6. القانون الواجب التطبيق' : '6. Loi Applicable'}
            </h2>
            <p>
              {isAr 
                ? 'تخضع هذه الشروط وتفسر وفقاً للقوانين المعمول بها في الجمهورية الجزائرية الديمقراطية الشعبية.' 
                : 'Ces conditions sont régies et interprétées conformément aux lois en vigueur dans la République Algérienne Démocratique et Populaire.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '7. تعديل الشروط' : '7. Modification des Conditions'}
            </h2>
            <p>
              {isAr 
                ? 'نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم نشر التغييرات على هذه الصفحة وتعتبر سارية المفعول فور نشرها.' 
                : 'Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications seront publiées sur cette page et considérées comme effectives dès leur publication.'}
            </p>
          </section>
        </div>

        <div className="mt-20 pt-10 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm italic">
            {isAr 
              ? 'شكراً لاختياركم نسيج. نحن ملتزمون بتقديم الأفضل لمنازلكم.' 
              : 'Merci d\'avoir choisi NASSEEJ. Nous nous engageons à offrir le meilleur pour vos intérieurs.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
