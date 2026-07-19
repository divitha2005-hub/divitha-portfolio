import React from 'react';
import { GraduationCap, MapPin, Code2, Cpu, BarChart3, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 px-[5%] relative bg-slate-950/20">
      <div className="max-w-6xl w-full mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-left space-y-4">
          <span className="text-sm font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-4 py-1.5 rounded-full w-fit">About Me</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent tracking-tight leading-tight">
            Bridging Software Foundations with Applied AI
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Bio and details */}
          <div className="lg:col-span-7 text-left space-y-6">
            <p className="text-slate-400 text-lg sm:text-xl leading-relaxed">
              I am a 4th-year student of <strong className="text-slate-200">Software Engineering</strong> at <strong className="text-slate-200">Vellore Institute of Technology (VIT), Vellore</strong>. My core competencies lie in building optimized software systems using Java and Python, with a deep interest in Artificial Intelligence and Machine Learning.
            </p>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              With a solid foundation in <strong className="text-slate-200">Data Structures & Algorithms (DSA)</strong>, I prioritize writing scalable, performant code. I leverage Python's rich ecosystem to explore neural network designs, NLP pipelines, and data models that transform raw variables into predictive insights.
            </p>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-semibold text-slate-300 border-l-2 border-indigo-500/50 pl-4 italic">
              "I approach engineering with an industry mindset: focusing on clean architecture, performance optimization, and robust logic designed to scale in production environments."
            </p>

            {/* Core Info Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-200 text-base leading-snug">Education</h4>
                  <p className="text-slate-400 text-sm">VIT Vellore</p>
                  <p className="text-slate-500 text-xs mt-1">Class of 2028 (Integrated M.Tech)</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-200 text-base leading-snug">Location</h4>
                  <p className="text-slate-400 text-sm">Vellore, Tamil Nadu, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Industry Mindset Cards Grid */}
          <div className="lg:col-span-5 w-full space-y-6">
            
            <h3 className="text-xl font-bold font-heading text-slate-200 text-left mb-4">Core Focus & Mindset</h3>

            {/* Card 1: Data Structures */}
            <div className="glass-panel p-6 rounded-2xl text-left border border-white/5 flex gap-4 items-start hover:border-indigo-500/20 transition-all duration-300">
              <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Code2 size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-heading font-bold text-slate-200 text-base">Optimized Data Structures</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Strong capabilities in DSA complexity analysis to ensure scalable runtime performance on large datasets.
                </p>
              </div>
            </div>

            {/* Card 2: AI Focus */}
            <div className="glass-panel p-6 rounded-2xl text-left border border-white/5 flex gap-4 items-start hover:border-cyan-500/20 transition-all duration-300">
              <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Cpu size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-heading font-bold text-slate-200 text-base">Applied Artificial Intelligence</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Interest in ML frameworks, training custom models in Python to resolve forecasting and predictive tasks.
                </p>
              </div>
            </div>

            {/* Card 3: Quality Architecture */}
            <div className="glass-panel p-6 rounded-2xl text-left border border-white/5 flex gap-4 items-start hover:border-emerald-500/20 transition-all duration-300">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <ShieldCheck size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-heading font-bold text-slate-200 text-base">Production-Ready Code</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Focusing on maintainable, self-documenting Object-Oriented design principles (OOP) in Java backend stacks.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
