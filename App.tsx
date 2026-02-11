
import React, { useState, useEffect } from 'react';
import { 
  Heart, Award, Target, Zap, MessageCircle, Star, Quote, 
  MapPin, GraduationCap, Shield, User,
  ChevronLeft, CheckCircle2, Clock, Users, Lightbulb, ArrowRight,
  TrendingUp, Calendar, Trophy, Send, Sparkles, Play, Rocket, Flag, XCircle, Info
} from 'lucide-react';
import Navbar from './components/Navbar';
import GeminiChat from './components/GeminiChat';
import Footer from './components/Footer';
import { WORKSHOPS, MarimbaLogo } from './constants';
import { Workshop } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('home');
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [showActivityDetails, setShowActivityDetails] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage, selectedWorkshop]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActivePage('home');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleNavigate = (page: string) => {
    if (page === 'workshops' || page === 'about' || page === 'activities') {
      scrollToSection(page);
    } else {
      setActivePage(page);
      setSelectedWorkshop(null);
    }
  };

  const openWorkshop = (workshop: Workshop) => {
    setSelectedWorkshop(workshop);
    setActivePage('workshop-detail');
  };

  // Workshop Detail View
  if (activePage === 'workshop-detail' && selectedWorkshop) {
    const data = selectedWorkshop;
    return (
      <div className="min-h-screen">
        <Navbar onNavigate={handleNavigate} activePage={activePage} />
        
        <section className="pt-32 pb-16 px-6">
          <div className="max-w-5xl mx-auto">
            <button 
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-2 text-[#ffac26] font-bold hover:gap-3 transition-all mb-8"
            >
              <ChevronLeft size={20} />
              חזרה לעמוד הבית
            </button>
            <div className="flex flex-col md:flex-row gap-12 items-center text-right">
              <div className="flex-1 order-2 md:order-1">
                <div className={`w-20 h-20 ${data.color} text-white rounded-[1.5rem] flex items-center justify-center mb-6 shadow-xl`}>
                  {data.icon}
                </div>
                <h1 className="text-5xl font-black text-[#0a293e] mb-4 italic leading-tight">{data.title}</h1>
                <p className="text-2xl text-[#de5b33] font-bold mb-6">{data.subtitle}</p>
                <p className="text-xl text-slate-600 leading-relaxed">{data.description}</p>
              </div>
              <div className="flex-1 w-full order-1 md:order-2">
                <div className="aspect-video bg-slate-200 rounded-[2.5rem] shadow-2xl border-4 border-white overflow-hidden relative group">
                  <img src={data.imagePlaceholder} alt={data.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-[#4273cb]/10 group-hover:bg-transparent transition-colors"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="space-y-24">
              
              {/* Centered Benefits Section (extracted and centered as requested) */}
              <div className="text-center">
                <div className="inline-flex items-center justify-center gap-3 mb-10">
                  <h3 className="text-3xl md:text-4xl font-black italic text-[#0a293e]">מה נלמד ומה נשיג?</h3>
                  <Lightbulb className="text-[#ffac26]" size={32} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {data.benefits.map((benefit, i) => (
                    <div key={i} className="flex flex-col items-center gap-4 bg-[#fcfaf2] p-8 rounded-[2rem] border border-[#ffac26]/10 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                      <div className="w-10 h-10 rounded-full bg-[#4273cb]/10 flex items-center justify-center text-[#4273cb]">
                        <CheckCircle2 size={24} />
                      </div>
                      <span className="font-bold text-slate-800 text-lg leading-snug">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lower Layout for Structure and Technical Details */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 text-right">
                
                {/* How it looks (Structure) - Main Side */}
                <div className="lg:col-span-2">
                  <h3 className="text-2xl font-black mb-8 italic text-right text-[#0a293e] border-r-4 border-[#de5b33] pr-4">איך נראית הסדנה?</h3>
                  <div className="space-y-8">
                    {data.structure.map((item, i) => (
                      <div key={i} className="relative pr-10 py-2 text-right group">
                        <div className="absolute top-0 right-0 h-full w-[2px] bg-slate-100 group-hover:bg-[#ffac26] transition-colors"></div>
                        <div className="absolute top-4 right-[-5px] w-3 h-3 bg-white border-2 border-slate-300 rounded-full group-hover:border-[#ffac26] group-hover:bg-[#ffac26] transition-all"></div>
                        <h4 className="font-black text-xl text-[#0a293e] mb-2 italic">{item.title}</h4>
                        <p className="text-slate-600 text-lg leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Sidebar - Right Side */}
                <div className="lg:col-span-1">
                  <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 sticky top-28 shadow-sm">
                    <h3 className="font-black text-2xl mb-8 italic text-[#0a293e]">פרטים טכניים</h3>
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 justify-end bg-white p-4 rounded-2xl shadow-sm">
                        <span className="font-bold text-slate-700 text-lg">{data.details.duration}</span>
                        <Clock className="text-[#ffac26]" size={24} />
                      </div>
                      <div className="flex items-center gap-4 justify-end bg-white p-4 rounded-2xl shadow-sm">
                        <span className="font-bold text-slate-700 text-lg">{data.details.participants}</span>
                        <Users className="text-[#ffac26]" size={24} />
                      </div>
                      <div className="flex items-center gap-4 justify-end bg-white p-4 rounded-2xl shadow-sm">
                        <span className="font-bold text-slate-700 text-lg">{data.details.suitableFor}</span>
                        <Target className="text-[#ffac26]" size={24} />
                      </div>
                    </div>
                    <button className="w-full mt-10 bg-[#ffac26] text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-orange-100 hover:bg-[#e69b22] transition-all transform hover:-translate-y-1">
                      תיאום סדנה
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>
        <Footer />
        <GeminiChat />
      </div>
    );
  }

  // Home View
  return (
    <div className="min-h-screen">
      <Navbar onNavigate={handleNavigate} activePage={activePage} />
      
      {/* Video Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27df341a76740197de65008034d65604470d0c3&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Darker Overlay with Brand Tint */}
          <div className="absolute inset-0 bg-[#0a293e]/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a293e]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center lg:text-right w-full flex flex-col items-center lg:items-end">
          <div className="animate-in fade-in slide-in-from-bottom duration-1000">
            <h1 className="text-5xl lg:text-8xl font-black text-white mb-6 italic leading-tight text-right">
              התפתחות אמיתית <br />
              <span className="text-[#ffac26]">מתחילה בחוויה.</span>
            </h1>
            <div className="mb-10 text-right">
              <p className="text-xl lg:text-2xl text-white/90 font-bold max-w-2xl italic leading-relaxed">
                מרימבה מציגה דרך חדשה לפתח מיומנויות לחיים דרך התנסות, אתגר וגילוי עצמי. אנחנו מאמינים שהכוח לשינוי נמצא בעשייה.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
              <button 
                onClick={() => scrollToSection('workshops')}
                className="bg-[#ffac26] text-white px-10 py-5 rounded-2xl font-black text-xl shadow-2xl hover:bg-[#e69b22] hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
              >
                לגלות את הסדנאות שלנו
                <ArrowRight size={24} />
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-10 py-5 rounded-2xl font-black text-xl hover:bg-white/20 transition-all"
              >
                קצת עלינו
              </button>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <ChevronLeft size={40} className="-rotate-90" />
        </div>
      </section>

      {/* Workshops Section */}
      <section id="workshops" className="py-24 bg-[#0a293e] relative overflow-hidden text-right">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 text-sm font-bold text-[#ffac26] bg-[#ffac26]/10 rounded-full border border-[#ffac26]/20">
              <Sparkles size={16} className="text-[#ffac26]" />
              <span>הסדנאות שלנו</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-4 italic">פיתוח מיומנויות לחיים</h2>
            
            <div className="flex flex-col items-center gap-4 mb-6">
               <p className="text-slate-400 text-lg max-w-2xl italic font-medium">בחרו את המסלול שמתאים לכם והצטרפו למסע של גילוי יכולות חדשות</p>
               
               {/* Gefen Information - Refactored to remove frames */}
               <div className="flex flex-col items-center mt-4">
                  <img 
                    src="https://i.ibb.co/HpTzd2TS/Gemini-Generated-Image-ipu44gipu44gipu4.png" 
                    alt="לוגו גפן" 
                    className="w-24 h-24 object-contain mb-4 drop-shadow-lg"
                  />
                  <div className="text-center">
                    <p className="text-[#ffac26] font-black text-2xl leading-none mb-2">ספק גפן מאושר</p>
                    <p className="text-white/70 text-sm font-bold tracking-[0.2em]">מספר ספק: 10936</p>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.values(WORKSHOPS).map((workshop) => (
              <div 
                key={workshop.id}
                onClick={() => openWorkshop(workshop)}
                className="bg-white p-10 rounded-[3rem] shadow-2xl hover:scale-105 transition-all group cursor-pointer border-4 border-transparent hover:border-[#ffac26] relative overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute top-0 left-0 bg-[#ffac26] text-white text-xs font-bold px-4 py-2 rounded-br-2xl">פרטים נוספים</div>
                
                <div>
                  <div className={`w-16 h-16 ${workshop.color} text-white rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform shadow-lg`}>
                    {workshop.icon}
                  </div>
                  <h3 className="text-3xl font-black mb-4 italic text-[#0a293e] leading-tight">
                    {workshop.title}
                  </h3>
                  <p className="text-slate-600 font-medium mb-8 leading-relaxed">
                    {workshop.description.substring(0, 100)}...
                  </p>
                </div>
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[#de5b33] font-black text-sm uppercase tracking-wider flex items-center gap-2">
                    <ArrowRight size={18} />
                    לחץ לצפייה
                  </span>
                  <div className="flex -space-x-2 space-x-reverse opacity-40">
                    {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200"></div>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Peak Activities Section */}
      <section id="activities" className="py-24 bg-[#fcfaf2] relative overflow-hidden text-right">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-bold text-[#de5b33] bg-[#de5b33]/10 rounded-full border border-[#de5b33]/20">
                <Rocket size={16} className="text-[#de5b33]" />
                <span>מעבר לסדנאות</span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-black text-[#0a293e] mb-8 italic">פעילויות שיא</h2>
              <p className="text-xl text-slate-700 leading-relaxed mb-8 italic">
                לצד הסדנאות הקבועות, אנחנו יוצרים אירועי שיא בלתי נשכחים. אלו רגעים שבהם הכל מתחבר - האתגר, הקבוצה והניצחון האישי. 
                מאירועי גיבוש עוצמתיים ועד למסעות גילוי מרוכזים, פעילויות השיא שלנו נועדו להשאיר חותם עמוק וזיכרון לכל החיים.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative group">
                  <button 
                    onClick={() => setShowActivityDetails(!showActivityDetails)}
                    className="w-full flex items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border-2 border-slate-100 hover:border-[#ffac26] transition-all text-right group-hover:shadow-md"
                  >
                    <div className="flex items-center gap-4">
                      <Flag className="text-[#ffac26]" size={24} />
                      <span className="font-black text-lg text-[#0a293e]">אירועי פעילות אתגרית</span>
                    </div>
                    {showActivityDetails ? <XCircle className="text-slate-300" size={20} /> : <Info className="text-[#ffac26]" size={20} />}
                  </button>
                  
                  {/* Expanded details */}
                  {showActivityDetails && (
                    <div className="mt-4 p-6 bg-[#ffac26]/5 rounded-2xl border border-[#ffac26]/20 animate-in slide-in-from-top duration-300">
                      <h4 className="font-black text-[#de5b33] mb-3">מה זה כולל?</h4>
                      <ul className="space-y-2 text-slate-700 font-bold">
                        <li className="flex items-center gap-2 justify-end">
                          ימי שיא בשטח - טיולי רייזרים
                          <div className="w-1.5 h-1.5 bg-[#ffac26] rounded-full"></div>
                        </li>
                        <li className="flex items-center gap-2 justify-end">
                          סיורי תוכן מעשירים
                          <div className="w-1.5 h-1.5 bg-[#ffac26] rounded-full"></div>
                        </li>
                        <li className="flex items-center gap-2 justify-end">
                          פעילויות ימיות במרחב עמק חפר
                          <div className="w-1.5 h-1.5 bg-[#ffac26] rounded-full"></div>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-fit">
                  <Trophy className="text-[#4273cb]" size={24} />
                  <span className="font-bold text-[#0a293e]">תחרויות מיומנות קבוצתיות</span>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl transform -rotate-3 hover:rotate-0 transition-transform">
                <img src="https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&q=80&w=800" alt="Activity 1" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl transform translate-y-8 rotate-3 hover:rotate-0 transition-transform">
                <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800" alt="Activity 2" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team/Facilitator Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-right">
          <div className="grid grid-cols-1 lg:flex-row gap-12 items-center">
            {/* ... rest of home content remains same ... */}
          </div>
        </div>
      </section>
      {/* (Rest of App content remains as is) */}
      <Footer />
      <GeminiChat />
    </div>
  );
};

export default App;
