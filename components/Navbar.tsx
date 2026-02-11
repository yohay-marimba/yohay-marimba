
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { MarimbaLogo } from '../constants';

interface NavbarProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { id: 'home', label: 'דף הבית' },
    { id: 'workshops', label: 'סדנאות' },
    { id: 'activities', label: 'פעילויות שיא' },
    { id: 'about', label: 'קצת עלינו' },
    { id: 'contact', label: 'צור קשר' },
  ];

  return (
    <nav className={`fixed top-0 z-[100] w-full transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-md' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 group cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          <MarimbaLogo size={60} className="transition-transform group-hover:scale-105 duration-300" />
          <div className="flex flex-col leading-none text-right">
            <span className="font-extrabold text-2xl tracking-widest text-[#ffac26] uppercase" style={{ letterSpacing: '0.15em' }}>MARIMBA</span>
            <span className="text-sm font-bold text-[#ffac26] opacity-90 mt-1">פיתוח מיומנויות לחיים</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6 space-x-reverse text-lg font-extrabold">
          {links.map(link => (
            <button 
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`${activePage === link.id ? 'text-[#ffac26] border-b-2 border-[#ffac26]' : 'text-[#ffac26] hover:text-[#de5b33]'} transition-all pb-1 whitespace-nowrap`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#ffac26]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-orange-100 p-6 absolute w-full left-0 animate-in slide-in-from-top duration-300 shadow-xl">
          <div className="flex flex-col gap-6 text-right font-extrabold text-xl">
            {links.map(link => (
              <button 
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className="text-[#ffac26]"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;