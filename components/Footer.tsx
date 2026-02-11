
import React from 'react';
import { MarimbaLogo } from '../constants';
import { Instagram, Facebook, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a293e] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-right">
          <div className="space-y-4">
            <div className="flex items-center gap-3 justify-end">
              <MarimbaLogo size={40} />
              <span className="font-black text-2xl italic">מרימבה</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs ml-auto">
              פיתוח מיומנויות לחיים. פלטפורמה להתפתחות אישית ומקצועית דרך חוויה, התנסות וחשיפה למגוון מיומנויות.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold text-[#ffac26] uppercase tracking-widest text-xs">פרטי התקשרות</h4>
            <div className="flex flex-col gap-3 text-slate-300 text-sm font-bold">
              <a href="mailto:yohaybuhbut@gmail.com" className="flex items-center gap-2 justify-end hover:text-white transition-colors">
                yohaybuhbut@gmail.com
                <Mail size={16} className="text-[#4273cb]" />
              </a>
              <a href="tel:0547427141" className="flex items-center gap-2 justify-end hover:text-white transition-colors">
                0547-427141
                <Phone size={16} className="text-[#4273cb]" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-[#ffac26] uppercase tracking-widest text-xs">עקבו אחרינו</h4>
            <div className="flex gap-4 justify-end">
              <a 
                href="https://www.instagram.com/yohaybuhbut/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#0a293e]/50 border border-slate-700 rounded-xl flex items-center justify-center hover:bg-[#de5b33] transition-all"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.facebook.com/MarimbaLearning" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#0a293e]/50 border border-slate-700 rounded-xl flex items-center justify-center hover:bg-[#4273cb] transition-all"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-[11px] font-bold text-slate-500 uppercase tracking-widest">
          © {new Date().getFullYear()} יוחאי בוחבוט | מרימבה - פיתוח מיומנויות לחיים
        </div>
      </div>
    </footer>
  );
};

export default Footer;
