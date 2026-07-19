import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Simple active section highlight logic
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'achievements', 'contact'];
      let currentSection = 'home';
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offsetTop = el.offsetTop - 100;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'py-4 bg-slate-950/80 border-b border-white/5 backdrop-blur-md shadow-lg shadow-black/20' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-6xl w-[90%] mx-auto flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} 
          className="flex items-center gap-3 no-underline group"
        >
          <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
            GD
          </span>
          <span className="text-base font-bold tracking-wider text-slate-200 hidden sm:inline-block font-heading group-hover:text-white transition-colors">
            Gondu Divitha
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {['about', 'skills', 'projects', 'experience', 'achievements'].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(item); }}
              className={`text-sm font-semibold capitalize transition-colors duration-200 hover:text-white ${
                activeSection === item ? 'text-white border-b-2 border-indigo-500/80 pb-1' : 'text-slate-400'
              }`}
            >
              {item}
            </a>
          ))}
          
          <a 
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
            className="text-sm font-semibold text-white px-5 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-500 hover:border-transparent transition-all shadow-md shadow-indigo-500/5 hover:shadow-indigo-500/20"
          >
            Connect
          </a>
        </nav>

        {/* Mobile Toggle Buttons */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
            onClick={() => setIsMenuOpen(prev => !prev)}
            className="p-2 text-slate-400 hover:text-white"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="absolute top-[70px] left-0 w-full h-[calc(100vh-70px)] bg-slate-950/95 backdrop-blur-lg flex flex-col justify-center items-center gap-8 border-t border-white/5 md:hidden">
          {['about', 'skills', 'projects', 'experience', 'achievements', 'contact'].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(item); }}
              className={`text-xl font-bold capitalize transition-colors duration-200 hover:text-white ${
                activeSection === item ? 'text-indigo-400' : 'text-slate-400'
              }`}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
