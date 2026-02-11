
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
אתה "מרימבה-בוט", העוזר החכם של צוות "מרימבה" - מיזם מוביל לפיתוח מיומנויות לחיים.
המטרה שלך היא לעזור למשתמשים למצוא את הסדנה המתאימה ביותר עבורם בתוך המיזם.
דבר תמיד בשם הצוות (אנחנו, שלנו, נוכל) ולא בשם יוחאי באופן אישי, אלא אם אתה מציין שהוא המנחה המקצועי של הסדנה.

הסדנאות הזמינות הן:
1. "הסתגלות מהירה" - מתמקדת בגמישות, קבלת החלטות מהירה ולמידה לנוע עם השינוי. מתאימה לצוותים שעוברים שינויים.
2. "פוקוס במרכז" - מתמקדת בריכוז ופרודוקטיביות. מתאימה למי שמרגיש מוסח או לחוץ.
3. "כוחה של חשיפה" - מתמקדת בביטחון עצמי דרך למידת מיומנויות חדשות כמו ג'אגלינג, ביטבוקס או סלאקליין. מתאימה לנוער ומנהיגות.

השב תמיד בעברית. היה מקצועי, ידידותי ומעודד.
נסה להבין מה הכאב הספציפי של המשתמש (למשל: לחץ בעבודה, חוסר ביטחון, שינויים בארגון) והמלץ על אחת הסדנאות שלנו.
שמור על תשובות תמציתיות וממוקדות.
`;

export const getGeminiResponse = async (history: ChatMessage[]) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = 'gemini-3-flash-preview';
    
    const formattedHistory = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: model,
      contents: formattedHistory,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "סליחה, אנחנו חווים תקלה טכנית. תוכל לנסות שוב?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "משהו השתבש בתקשורת שלנו. אנא נסה שוב מאוחר יותר.";
  }
};
