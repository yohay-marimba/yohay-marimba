
import React from 'react';
import { Zap, Target, Brain } from 'lucide-react';
import { Workshop } from './types';

export const MarimbaLogo: React.FC<{ size?: number; className?: string }> = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 200 200" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      {/* Blue Gradient - Top Diamond */}
      <linearGradient id="blueGrad" x1="100" y1="20" x2="100" y2="85" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7db6e8" />
        <stop offset="100%" stopColor="#3b7bc4" />
      </linearGradient>
      
      {/* Orange Gradient - Left Pill */}
      <linearGradient id="orangeGrad" x1="40" y1="80" x2="120" y2="160" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ffb84d" />
        <stop offset="100%" stopColor="#f48120" />
      </linearGradient>
      
      {/* Red/Coral Gradient - Right Pill */}
      <linearGradient id="redGrad" x1="130" y1="80" x2="180" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f28261" />
        <stop offset="100%" stopColor="#d14b30" />
      </linearGradient>

      {/* Glossy Reflection Overlay */}
      <linearGradient id="highlight" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0.45" />
        <stop offset="50%" stopColor="white" stopOpacity="0.1" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </linearGradient>

      {/* Soft Shadow for depth */}
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
        <feOffset dx="0" dy="6" result="offsetblur" />
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.25" />
        </feComponentTransfer>
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <g filter="url(#shadow)">
      {/* Top Blue Shape (Diamond) */}
      <g transform="translate(100, 52) rotate(45)">
        <rect x="-26" y="-26" width="52" height="52" rx="14" fill="url(#blueGrad)" />
        <rect x="-26" y="-26" width="52" height="52" rx="14" fill="url(#highlight)" />
      </g>

      {/* Bottom Left Orange Shape (Long Pill) */}
      <g transform="translate(85, 115) rotate(-40)">
        <rect x="-55" y="-21" width="110" height="42" rx="21" fill="url(#orangeGrad)" />
        <rect x="-55" y="-21" width="110" height="42" rx="21" fill="url(#highlight)" />
      </g>

      {/* Bottom Right Coral Shape (Short Pill) */}
      <g transform="translate(148, 110) rotate(40)">
        <rect x="-28" y="-20" width="56" height="40" rx="20" fill="url(#redGrad)" />
        <rect x="-28" y="-20" width="56" height="40" rx="20" fill="url(#highlight)" />
      </g>
    </g>
  </svg>
);

export const WORKSHOPS: Record<string, Workshop> = {
  'adaptation': {
    id: 'adaptation',
    title: "הסתגלות מהירה",
    subtitle: "ללמוד לנוע עם השינוי",
    icon: <Zap size={32} />,
    color: "bg-[#ffac26]",
    description: "בעולם שמשתנה כל רגע, היכולת להסתגל היא לא רק 'בונוס' - היא כלי הישרדותי והתפתחותי. בסדנה זו אנחנו לא רק מדברים על שינוי, אנחנו חווים אותו דרך הידיים והגוף.",
    benefits: [
      "שיפור יכולת קבלת החלטות תחת לחץ",
      "פיתוח גמישות מחשבתית ופיזית",
      "חיזוק הביטחון העצמי מול אתגרים חדשים",
      "הבנת הקשר בין גוף, מיקוד ותוצאה"
    ],
    structure: [
      { title: "שלב א: ניפוץ הפרדיגמה", text: "תרגילים ראשוניים שמערערים את מה שאנחנו 'יודעים' לעשות." },
      { title: "שלב ב: כניסה לזרימה", text: "אימון במיומנויות חדשות תוך שינוי חוקי המשחק בזמן אמת." },
      { title: "שלב ג: עיבוד והטמעה", text: "איך לוקחים את תחושת ההצלחה מהסדנה אל חיי היומיום והעבודה." }
    ],
    details: {
      duration: "90-120 דקות",
      participants: "עד 25 משתתפים",
      suitableFor: "צוותים, בני נוער, מנהלים"
    },
    imagePlaceholder: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1000"
  },
  'focus': {
    id: 'focus',
    title: "פוקוס במרכז",
    subtitle: "דיוק המיקוד בסביבה רועשת",
    icon: <Target size={32} />,
    color: "bg-[#4273cb]",
    description: "בעידן של הסחות דעת בלתי פוסקות, היכולת להתמקד היא כוח על. סדנה זו מעניקה כלים פרקטיים לשיפור הריכוז דרך תרגילי קואורדינציה ונוכחות.",
    benefits: [
      "הגברת הפרודוקטיביות האישית",
      "הפחתת מתח וחרדה סביב ריבוי משימות",
      "שיפור הזיכרון והיכולת הלימודית",
      "כלים לשליטה עצמית ומשמעת"
    ],
    structure: [
      { title: "מבוא למיקוד", text: "זיהוי הסחות הדעת המרכזיות בחיינו." },
      { title: "תרגול גופני", text: "חיבור בין תנועה למיקוד ראייה ומחשבה." },
      { title: "שיטת הדיוק", text: "בניית שגרה שתומכת בריכוז עמוק." }
    ],
    details: {
      duration: "120 דקות",
      participants: "עד 30 משתתפים",
      suitableFor: "ארגונים, סטודנטים, גורמי חינוך"
    },
    imagePlaceholder: "https://images.unsplash.com/photo-1533513361448-6a3f019f864f?auto=format&fit=crop&q=80&w=1000"
  },
  'exposure': {
    id: 'exposure',
    title: "כוחה של חשיפה",
    subtitle: "גילוי מיומנויות ככלי לביטחון",
    icon: <Brain size={32} />,
    color: "bg-[#de5b33]",
    description: "חשיפה למיומנויות חדשות (כמו ג'אגלינג, ביטבוקס או סלאקליין) בונה את האמונה העצמית. כשמגלים שאפשר ללמוד 'הכל', השמיים הם הגבול.",
    benefits: [
      "חיזוק תחושת המסוגלות העצמית",
      "למידה איך ללמוד",
      "שבירת פחד מכישלון",
      "פיתוח חשיבה יצירתית מחוץ לקופסה"
    ],
    structure: [
      { title: "חשיפה לאתגר", text: "התנסות במיומנות 'בלתי אפשרית' לכאורה." },
      { title: "פירוק והרכבה", text: "למידה מובנית המביאה להצלחות קטנות ומהירות." },
      { title: "ביטחון דרך עשייה", text: "הפיכת החוויה לאסטרטגיית חיים." }
    ],
    details: {
      duration: "90 דקות",
      participants: "עד 40 משתתפים",
      suitableFor: "נוער בסיכון, קבוצות מנהיגות, משפחות"
    },
    imagePlaceholder: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1000"
  }
};
