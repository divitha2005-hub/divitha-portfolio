import React, { useState, useEffect } from 'react';
import { Mail, ArrowDown } from 'lucide-react';

const Hero = () => {
  const words = ["Java & Python Developer", "Aspiring AI Engineer", "Software Engineering Student"];
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentWord = words[wordIndex];

    const handleTyping = () => {
      if (isDeleting) {
        setTypedText(currentWord.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      } else {
        setTypedText(currentWord.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }

      // Deleting complete
      if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setWordIndex(prev => (prev + 1) % words.length);
        timer = setTimeout(handleTyping, 500); // delay before starting next
      } 
      // Typing complete
      else if (!isDeleting && charIndex === currentWord.length) {
        setIsDeleting(true);
        timer = setTimeout(handleTyping, 2000); // pause at complete word
      } 
      // General character typing/deleting delay
      else {
        timer = setTimeout(handleTyping, isDeleting ? 60 : 120);
      }
    };

    timer = setTimeout(handleTyping, 100);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex]);

  const scrollToSection = (id) => {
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
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative px-[5%] overflow-hidden pt-24"
    >
      {/* Background Orbs */}
      <div className="glow-orb orb-primary"></div>
      <div className="glow-orb orb-secondary"></div>

      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-16 z-10">
        {/* Left: Text Details */}
        <div className="flex-1 text-left space-y-6">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold text-xs animate-pulse-dot">
            <span className="w-2 h-2 rounded-full bg-emerald-500 relative"></span>
            <span>Available for SDE & AI Internships</span>
          </div>

          <p className="text-slate-400 text-lg font-medium tracking-wide">Hello, World! I am</p>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-heading tracking-tight leading-[1.05] text-slate-100">
            Gondu Divitha
          </h1>

          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-400 h-[40px]">
            <span className="text-gradient">{typedText}</span>
            <span className="text-cyan-400 font-light animate-pulse font-sans">|</span>
          </h2>

          <p className="text-slate-400 max-w-lg text-lg leading-relaxed">
            Integrated M.Tech Student in Software Engineering at VIT Vellore (2023 - 2028). Passionate about combining robust software principles with cutting-edge artificial intelligence.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3 rounded-lg font-semibold bg-gradient-to-r from-indigo-600 to-cyan-500 text-white hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              View Work
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3 rounded-lg font-semibold bg-transparent border border-white/10 text-slate-200 hover:text-white hover:bg-white/5 transition-all duration-300 hover:-translate-y-0.5"
            >
              Contact Me
            </button>
          </div>

          {/* Socials */}
          <div className="flex gap-4 pt-6">
            <a 
              href="https://linkedin.com/in/gondu-divitha-b9733331" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/5 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/5 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300"
              aria-label="GitHub"
            >
              <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <a 
              href="mailto:divitha.2005@gmail.com" 
              className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/5 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>

            {/* Resume button Option */}
            <a 
              href="resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/5 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300 text-xs font-semibold"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              Resume
            </a>
          </div>
        </div>

        {/* Right: Circular Glowing Profile Picture */}
        <div className="flex-1 flex justify-center items-center relative">
          {/* Pulsing Gradient background ring */}
          <div className="absolute w-[290px] sm:w-[340px] h-[290px] sm:h-[340px] rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 filter blur-2xl opacity-40 animate-pulse z-0"></div>
          
          <div className="relative w-[280px] sm:w-[330px] h-[280px] sm:h-[330px] rounded-full border-[4px] border-white/5 overflow-hidden shadow-2xl shadow-indigo-500/20 bg-slate-900 transition-all duration-500 hover:scale-[1.03] hover:rotate-1 hover:border-cyan-500/50 z-10 group">
            <img 
              src="profile.jpg" 
              alt="Gondu Divitha Profile Photo" 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>


    </section>
  );
};

export default Hero;
