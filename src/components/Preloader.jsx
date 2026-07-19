import React, { useEffect, useState } from 'react';

const Preloader = ({ onComplete }) => {
  const [fade, setFade] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Fade in text elements shortly after mount
    const textTimer = setTimeout(() => {
      setShowText(true);
    }, 200);

    // Trigger page slide/fade out after 3.2 seconds
    const exitTimer = setTimeout(() => {
      setFade(true);
      setTimeout(onComplete, 800); // Trigger completion callback
    }, 3800);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 bg-slate-950 z-[9999] flex flex-col items-center justify-center transition-all duration-1000 ease-in-out ${
      fade ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
    }`}>
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-indigo-500/10 rounded-full filter blur-[80px] pointer-events-none animate-pulse"></div>

      {/* Main Interactive Loading Orbit Animation */}
      <div className="relative flex flex-col items-center space-y-10 z-10 max-w-xl px-8 text-center">
        
        {/* Animated Double Orbit Rings */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          {/* Outer Ring - Spins Clockwise */}
          <div className="absolute inset-0 rounded-full border-[2px] border-t-indigo-500 border-r-cyan-400 border-b-transparent border-l-transparent animate-spin"></div>
          {/* Inner Ring - Spins Counter-Clockwise */}
          <div className="absolute inset-2 rounded-full border-[1.5px] border-t-transparent border-r-transparent border-b-fuchsia-400 border-l-pink-400 animate-[spin_1.5s_linear_infinite_reverse]"></div>
          {/* Center GD Core Badge */}
          <div className="w-16 h-16 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center shadow-lg shadow-indigo-500/5">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 font-heading font-black text-lg">
              GD
            </span>
          </div>
        </div>

        {/* Text Area */}
        <div className={`space-y-6 transition-all duration-1000 transform ${
          showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          {/* Recruiter Greeting */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-400 bg-cyan-500/10 px-3.5 py-1.2 rounded-full">
              System Gateway
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-100 tracking-wide mt-2">
              Welcome to my Portfolio
            </h1>
          </div>

          {/* Tech Quote */}
          <div className="max-w-md mx-auto space-y-2 border-l-2 border-indigo-500/30 pl-4 py-1 italic">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              "Any sufficiently advanced technology is indistinguishable from magic."
            </p>
            <p className="text-xs text-slate-500 font-heading tracking-wide not-italic font-bold">
              — Arthur C. Clarke
            </p>
          </div>
        </div>

        {/* Animated Progress Track Bar */}
        <div className="w-48 h-[2px] bg-slate-900 rounded-full overflow-hidden relative mt-4">
          <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-fuchsia-400 w-full -translate-x-full animate-[loadingBar_3s_ease-in-out_infinite]"></div>
        </div>

      </div>
    </div>
  );
};

export default Preloader;
