import React, { useState } from 'react';
import { Terminal, Database, Code, Brain, Laptop, Settings, ArrowRight } from 'lucide-react';

const Skills = () => {
  const [filter, setFilter] = useState('all');

  const skillsData = [
    { name: "Java", desc: "OOP principles, collections framework, multi-threading, backend logic", cat: "sde", icon: <Code size={20} />, bg: "bg-rose-500/10 border-rose-500/20 text-rose-400" },
    { name: "Python", desc: "Scripting, algorithmic logic, data processing, deep learning integration", cat: "ai", icon: <Terminal size={20} />, bg: "bg-sky-500/10 border-sky-500/20 text-sky-400" },
    { name: "Data Structures", desc: "Sorting/searching, graphs, trees, algorithms optimization", cat: "sde", icon: <Code size={20} />, bg: "bg-purple-500/10 border-purple-500/20 text-purple-400" },
    { name: "Machine Learning", desc: "PyTorch, Scikit-learn, Neural Networks, Predictive Modeling", cat: "ai", icon: <Brain size={20} />, bg: "bg-teal-500/10 border-teal-500/20 text-teal-400" },
    { name: "Artificial Intelligence", desc: "Predictive networks, vector embeddings, NLP algorithms", cat: "ai", icon: <Brain size={20} />, bg: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400" },
    { name: "Deep Learning", desc: "Designing neural networks, training CNN/RNN layers, tensor transformations using PyTorch", cat: "ai", icon: <Brain size={20} />, bg: "bg-pink-500/10 border-pink-500/20 text-pink-400" },
    { name: "Operating Systems", desc: "Kernel processes, scheduling algorithms, memory optimization, virtualization structures", cat: "sde", icon: <Settings size={20} />, bg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" },
    { name: "Cloud Computing", desc: "AWS/GCP fundamentals, serverless pipelines, virtualization, databases", cat: "web", icon: <Settings size={20} />, bg: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400" },
    { name: "SQL Database", desc: "Relational designs, schemas, queries optimization, MySQL database", cat: "sde", icon: <Database size={20} />, bg: "bg-amber-500/10 border-amber-500/20 text-amber-400" },
    { name: "Web Development", desc: "HTML5, modern CSS3 layouts, JavaScript dynamic client-side", cat: "web", icon: <Laptop size={20} />, bg: "bg-orange-500/10 border-orange-500/20 text-orange-400" },
    { name: "Git & Versioning", desc: "Collaboration workflows, branching strategies, commit history", cat: "web", icon: <Settings size={20} />, bg: "bg-yellow-500/10 border-yellow-500/20 text-yellow-400" },
    { name: "Development Tools", desc: "IntelliJ IDEA, VS Code, Linux operating systems, Google Colab", cat: "web", icon: <Terminal size={20} />, bg: "bg-slate-500/10 border-slate-500/20 text-slate-400" }
  ];

  const filteredSkills = filter === 'all' 
    ? skillsData 
    : skillsData.filter(s => s.cat === filter);

  return (
    <section id="skills" className="py-24 px-[5%] relative">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-left space-y-4">
          <span className="text-sm font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-4 py-1.5 rounded-full w-fit">My Toolbelt</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent tracking-tight leading-tight">Skills & Technologies</h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"></div>
        </div>

        {/* Skill Category Filters */}
        <div className="flex flex-wrap gap-3 justify-start">
          {[
            { id: 'all', label: 'All Stack' },
            { id: 'sde', label: 'Software Engineering' },
            { id: 'ai', label: 'AI & ML' },
            { id: 'web', label: 'Web & Tools' }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                filter === btn.id
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/20 border-transparent'
                  : 'bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSkills.map((skill, idx) => (
            <div 
              key={idx}
              className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col items-start text-left relative overflow-hidden group"
            >
              {/* Orb Glow Behind Icon */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none z-0"></div>
              
              {/* Custom Skill Icon Wrap */}
              <div className={`p-3 rounded-lg border flex items-center justify-center mb-6 z-10 ${skill.bg}`}>
                {skill.icon}
              </div>

              <h3 className="text-lg font-bold font-heading text-slate-200 mb-2 z-10">{skill.name}</h3>
              <p className="text-slate-400 text-sm leading-relaxed z-10">{skill.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
