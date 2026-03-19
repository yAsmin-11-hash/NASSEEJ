
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Language } from '../types';
import { translations } from '../translations';
import { PRODUCTS } from '../constants';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const FloatingChatbot: React.FC<{ lang: Language }> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: lang === 'ar' ? 'مرحباً! أنا مساعدك الذكي من نسيج. كيف يمكنني مساعدتك اليوم؟' : 'Bonjour ! Je suis votre assistant intelligent NASSEEJ. Comment puis-je vous aider aujourd\'hui ?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const isAr = lang === 'ar';

  const quickReplies = [
    { fr: 'Parlez-moi de vos collections', ar: 'حدثني عن مجموعاتكم' },
    { fr: 'Quelles sont vos horaires ?', ar: 'ما هي ساعات العمل؟' },
    { fr: 'J\'ai besoin d\'une consultation', ar: 'أحتاج إلى استشارة' },
  ];

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const getSystemInstruction = () => {
    const catalog = PRODUCTS.map(p => 
      `PRODUCT: ${p.name.fr} (${p.name.ar})\nID: ${p.id}\nPRICE: ${p.pricePerMeter} DA/m\nDESCRIPTION: ${p.description.fr}`
    ).join('\n\n');

    return `Vous êtes l'Assistant Virtuel NASSEEJ. 
    Votre mission est d'aider les clients à naviguer dans notre catalogue de tissus de luxe.
    Soyez poli, élégant et professionnel.
    Voici notre catalogue :
    ${catalog}
    
    COORDONNÉES: Baba Ali, Alger.
    Répondez toujours dans la langue de l'utilisateur.`;
  };

  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage = textToSend.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    if (!textOverride) setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const model = ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: getSystemInstruction(),
        }
      });

      const response = await model;
      setMessages(prev => [...prev, { role: 'model', text: response.text || '...' }]);
    } catch (err) {
      console.error("Chatbot Error:", err);
      setMessages(prev => [...prev, { role: 'model', text: isAr ? 'عذراً، حدث خطأ ما. يرجى المحاولة لاحقاً.' : 'Désolé, une erreur s\'est produite. Veuillez réessayer plus tard.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`fixed bottom-8 ${isAr ? 'left-8' : 'right-8'} z-[100] flex flex-col items-end`}>
      {/* Chat Window */}
      {isOpen && (
        <div className={`mb-4 w-[350px] md:w-[400px] h-[500px] bg-black/95 backdrop-blur-2xl border border-[#C9A24D]/30 shadow-2xl flex flex-col rounded-xl overflow-hidden animate-fade-in origin-bottom-${isAr ? 'left' : 'right'}`}>
          {/* Header */}
          <div className="bg-[#C9A24D] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-[#C9A24D] font-serif font-bold">N</div>
              <div>
                <h3 className="text-black text-xs font-bold uppercase tracking-widest">NASSEEJ AI</h3>
                <p className="text-black/60 text-[8px] uppercase tracking-widest font-bold">Online Assistant</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-black hover:opacity-50 transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#C9A24D] text-black rounded-tr-none' 
                    : 'bg-white/5 text-gray-300 border border-white/10 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 text-gray-500 p-3 rounded-lg text-xs italic animate-pulse">
                  {isAr ? 'جاري التفكير...' : 'Réflexion en cours...'}
                </div>
              </div>
            )}

            {!isLoading && messages[messages.length - 1].role === 'model' && (
              <div className="flex flex-wrap gap-2 pt-2">
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(reply[lang])}
                    className="text-[10px] bg-[#C9A24D]/10 border border-[#C9A24D]/30 text-[#C9A24D] px-3 py-1.5 rounded-full hover:bg-[#C9A24D] hover:text-black transition-all font-bold uppercase tracking-widest"
                  >
                    {reply[lang]}
                  </button>
                ))}
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={isAr ? 'اكتب رسالتك...' : 'Votre message...'}
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-[#C9A24D] transition-all"
            />
            <button 
              onClick={() => handleSendMessage()}
              disabled={isLoading}
              className="w-10 h-10 bg-[#C9A24D] text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
            >
              <svg className={`w-5 h-5 ${isAr ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 transform hover:scale-110 active:scale-95 border-2 ${
          isOpen 
            ? 'bg-black border-[#C9A24D] text-[#C9A24D] rotate-90' 
            : 'bg-[#C9A24D] border-transparent text-black'
        }`}
      >
        {isOpen ? (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        )}
      </button>
    </div>
  );
};

export default FloatingChatbot;
