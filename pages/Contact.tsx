
import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { useNavigate } from 'react-router-dom';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const Contact: React.FC<{ lang: Language }> = ({ lang }) => {
  const navigate = useNavigate();
  const t = (key: string) => translations[key]?.[lang] || key;
  const isAr = lang === 'ar';

  // Fix: Corrected MessageState typo to FormState and removed unnecessary casting
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: t('subjectQuote'),
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Updated query for Baba Ali
  const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=NASSEEJ+Baba+Ali+Alger+Zone+Industrielle';

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim()) {
      newErrors.name = t('errorNameRequired');
    }

    if (!form.email.trim()) {
      newErrors.email = t('errorEmailRequired');
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = t('errorEmailInvalid');
    }

    if (!form.message.trim()) {
      newErrors.message = t('errorMessageRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(false);

    if (validate()) {
      console.log('Form data:', form);
      setIsSubmitted(true);
      setForm({
        name: '',
        email: '',
        subject: t('subjectQuote'),
        message: ''
      });
      setErrors({});
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24">
          <div className="space-y-12">
            <div>
              <p className="text-[#FFFEF4] uppercase tracking-[0.4em] text-sm mb-4 font-light">{t('contactSubtitle')}</p>
              <h1 className="text-5xl font-sans font-light leading-tight text-[#FFFEF4] italic">
                {t('contactTitle')}
              </h1>
            </div>

            <div className="grid gap-8">
              <a 
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-6 group cursor-pointer outline-none"
              >
                <div className="w-12 h-12 border border-[#C9A24D]/30 flex items-center justify-center shrink-0 group-hover:bg-[#C9A24D] group-hover:text-[#FFFEF4] transition-standard rounded-none">
                  <span className="text-[#FFFEF4]">📍</span>
                </div>
                <div>
                  <h4 className="text-[#FFFEF4] uppercase tracking-widest text-xs mb-1 font-light">{t('contactAddressLabel')}</h4>
                  <p className="text-gray-400 group-hover:text-white transition-standard font-sans font-light">Zone Industrielle, Baba Ali, Alger, Algérie</p>
                  <span className="text-[#FFFEF4] text-[10px] uppercase tracking-widest mt-2 border-b border-[#C9A24D]/30 pb-1 inline-block group-hover:border-[#C9A24D] transition-standard font-light">
                    {isAr ? 'فتح في خرائط جوجل' : 'Ouvrir dans Google Maps'}
                  </span>
                </div>
              </a>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 border border-[#C9A24D]/30 flex items-center justify-center shrink-0 rounded-none">
                  <span className="text-[#FFFEF4]">📞</span>
                </div>
                <div>
                  <h4 className="text-[#FFFEF4] uppercase tracking-widest text-xs mb-1 font-light">{t('contactPhoneLabel')}</h4>
                  <p className="text-gray-400 font-sans font-light">0770433924</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 border border-[#C9A24D]/30 flex items-center justify-center shrink-0 rounded-none">
                  <span className="text-[#FFFEF4]">✉</span>
                </div>
                <div>
                  <h4 className="text-[#FFFEF4] uppercase tracking-widest text-xs mb-1 font-light">{t('contactEmailLabel')}</h4>
                  <p className="text-gray-400 font-sans font-light">contact@nasseej.dz</p>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="text-[#FFFEF4] uppercase tracking-widest text-xs mb-4 font-light">{t('contactHoursLabel')}</h4>
              <div className="grid grid-cols-2 text-sm text-gray-500 font-sans font-light">
                <p>Samedi - Jeudi</p>
                <p className={isAr ? 'text-left' : 'text-right'}>09:00 - 19:00</p>
                <p>Vendredi</p>
                <p className={isAr ? 'text-left' : 'text-right'}>Fermé / مغلق</p>
              </div>
            </div>

            <div className="p-6 bg-[#C9A24D]/5 border border-[#C9A24D]/20 rounded-none">
               <p className="text-[10px] uppercase tracking-widest text-[#FFFEF4] mb-4 font-light">{isAr ? 'هل تحتاج مساعدة في الموقع؟' : 'Besoin d\'aide pour nous situer ?'}</p>
               <button 
                 onClick={() => navigate('/concierge')}
                 className="text-[10px] uppercase tracking-[0.2em] font-light border-b border-[#C9A24D] pb-1 hover:text-white transition-all"
               >
                 {isAr ? 'اسأل خبير المواقع الذكي' : 'Consulter l\'Expert Géographique AI'}
               </button>
            </div>
          </div>

          <div className="bg-black p-10 border border-white/5 shadow-2xl rounded-none">
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-light">{t('contactFormName')}</label>
                  <input 
                    id="name"
                    name="name"
                    type="text" 
                    value={form.name}
                    onChange={handleChange}
                    className={`w-full bg-black border ${errors.name ? 'border-red-500/50' : 'border-white/10'} px-4 py-3 focus:outline-none focus:border-[#C9A24D] transition-standard rounded-none text-[#FFFEF4] font-sans font-light`} 
                  />
                  {errors.name && <p className="mt-2 text-[9px] text-red-500 uppercase tracking-widest">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-light">{t('contactFormEmail')}</label>
                  <input 
                    id="email"
                    name="email"
                    type="email" 
                    value={form.email}
                    onChange={handleChange}
                    className={`w-full bg-black border ${errors.email ? 'border-red-500/50' : 'border-white/10'} px-4 py-3 focus:outline-none focus:border-[#C9A24D] transition-standard rounded-none text-[#FFFEF4] font-sans font-light`} 
                  />
                  {errors.email && <p className="mt-2 text-[9px] text-red-500 uppercase tracking-widest">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-light">{t('contactFormSubject')}</label>
                <select 
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full bg-black border border-white/10 px-4 py-3 focus:outline-none focus:border-[#C9A24D] transition-standard rounded-none text-[#FFFEF4] font-sans font-light"
                >
                  <option value={t('subjectQuote')} className="bg-black">{t('subjectQuote')}</option>
                  <option value={t('subjectVisit')} className="bg-black">{t('subjectVisit')}</option>
                  <option value={t('subjectCollab')} className="bg-black">{t('subjectCollab')}</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-light">{t('contactFormMessage')}</label>
                <textarea 
                  id="message"
                  name="message"
                  rows={6} 
                  value={form.message}
                  onChange={handleChange}
                  className={`w-full bg-black border ${errors.message ? 'border-red-500/50' : 'border-white/10'} px-4 py-3 focus:outline-none focus:border-[#C9A24D] transition-standard resize-none rounded-none text-[#FFFEF4] font-sans font-light`}
                ></textarea>
                {errors.message && <p className="mt-2 text-[9px] text-red-500 uppercase tracking-widest">{errors.message}</p>}
              </div>

              {isSubmitted && (
                <div className="bg-[#C9A24D]/10 border border-[#C9A24D]/30 p-4 text-center animate-fade-in rounded-none">
                  <p className="text-[10px] text-[#FFFEF4] uppercase tracking-[0.2em] font-light">
                    {t('contactSuccess')}
                  </p>
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-[#C9A24D] text-[#FFFEF4] font-light uppercase tracking-widest py-4 transition-standard hover:scale-[1.01] active:scale-95 rounded-none"
              >
                {t('contactFormSubmit')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
