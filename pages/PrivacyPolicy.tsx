
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { motion } from 'motion/react';

interface PrivacyPolicyProps {
  lang: Language;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ lang }) => {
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
            {isAr ? 'سياسة الخصوصية' : 'Politique de Confidentialité'}
          </h1>
          <p className="text-gray-500 uppercase tracking-[0.3em] text-xs">
            {isAr ? 'آخر تحديث: 10 مارس 2026' : 'Dernière mise à jour : 10 Mars 2026'}
          </p>
        </motion.div>

        <div className={`prose prose-invert max-w-none space-y-12 text-gray-300 font-light leading-relaxed ${isAr ? 'text-right font-arabic' : 'font-sans'}`}>
          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '1. مقدمة' : '1. Introduction'}
            </h2>
            <p>
              {isAr 
                ? 'نحن في نسيج (NASSEEJ) نولي أهمية قصوى لخصوصيتك. توضح هذه السياسة كيفية جمعنا واستخدامنا وحمايتنا لمعلوماتك الشخصية عند استخدامك لموقعنا وخدماتنا.' 
                : 'Chez NASSEEJ, nous accordons une importance primordiale à votre vie privée. Cette politique explique comment nous collectons, utilisons et protégeons vos informations personnelles lorsque vous utilisez notre site et nos services.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '2. المعلومات التي نجمعها' : '2. Informations que nous collectons'}
            </h2>
            <p>{isAr ? 'نجمع المعلومات التالية:' : 'Nous collectons les informations suivantes :'}</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>{isAr ? 'معلومات الهوية: الاسم، البريد الإلكتروني (عبر تسجيل الدخول بجوجل).' : 'Informations d\'identité : Nom, adresse e-mail (via Google Login).'}</li>
              <li>{isAr ? 'معلومات الاستخدام: تفضيلات التصميم، قياسات الستائر، والمنتجات المفضلة.' : 'Informations d\'utilisation : Préférences de design, mesures de rideaux, et produits favoris.'}</li>
              <li>{isAr ? 'الموقع الجغرافي: لتقديم خدمات مخصصة في مناطق معينة في الجزائر.' : 'Localisation : Pour proposer des services personnalisés dans certaines régions d\'Algérie.'}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '3. كيف نستخدم معلوماتك' : '3. Comment nous utilisons vos informations'}
            </h2>
            <p>{isAr ? 'نستخدم بياناتك من أجل:' : 'Nous utilisons vos données pour :'}</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>{isAr ? 'تخصيص تجربتك وتقديم توصيات دقيقة.' : 'Personnaliser votre expérience et fournir des recommandations précises.'}</li>
              <li>{isAr ? 'معالجة طلبات الاقتباس والتواصل معك عبر واتساب.' : 'Traiter vos demandes de devis et vous contacter via WhatsApp.'}</li>
              <li>{isAr ? 'تحسين جودة منتجاتنا وخدماتنا.' : 'Améliorer la qualité de nos produits et services.'}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '4. حماية البيانات' : '4. Protection des données'}
            </h2>
            <p>
              {isAr 
                ? 'نستخدم تقنيات التشفير المتقدمة وخدمات Firebase الآمنة لضمان حماية بياناتك من الوصول غير المصرح به. نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة.' 
                : 'Nous utilisons des technologies de chiffrement avancées et les services sécurisés de Firebase pour garantir que vos données sont protégées contre tout accès non autorisé. Nous ne vendons ni ne louons vos informations personnelles à des tiers.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '5. حقوقك' : '5. Vos droits'}
            </h2>
            <p>
              {isAr 
                ? 'لديك الحق في الوصول إلى بياناتك الشخصية، تصحيحها، أو طلب حذفها في أي وقت. يمكنك القيام بذلك عبر إعدادات حسابك أو التواصل معنا مباشرة.' 
                : 'Vous avez le droit d\'accéder à vos données personnelles, de les corriger ou de demander leur suppression à tout moment. Vous pouvez le faire via les paramètres de votre compte ou en nous contactant directement.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '6. ملفات تعريف الارتباط (Cookies)' : '6. Cookies'}
            </h2>
            <p>
              {isAr 
                ? 'نستخدم ملفات تعريف الارتباط لتحسين أداء الموقع وتذكر تفضيلاتك. يمكنك إدارة تفضيلات ملفات تعريف الارتباط عبر إعدادات متصفحك.' 
                : 'Nous utilisons des cookies pour améliorer les performances du site et mémoriser vos préférences. Vous pouvez gérer vos préférences de cookies via les paramètres de votre navigateur.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#C9A24D] mb-4">
              {isAr ? '7. الاتصال بنا' : '7. Contactez-nous'}
            </h2>
            <p>
              {isAr 
                ? 'إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى الاتصال بنا عبر البريد الإلكتروني أو واتساب.' 
                : 'Si vous avez des questions concernant cette politique de confidentialité, veuillez nous contacter par e-mail ou WhatsApp.'}
            </p>
            <div className="mt-6 p-6 bg-black border border-white/5 rounded-sm">
              <p className="text-[#C9A24D] font-bold">NASSEEJ LUXURY TEXTILES</p>
              <p>Email: contact@nasseej.dz</p>
              <p>WhatsApp: +213 770 43 39 24</p>
              <p>Alger, Algérie</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
