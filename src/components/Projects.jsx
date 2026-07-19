import React from 'react';
import { ExternalLink, Code2 } from 'lucide-react';

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: "RAG System",
      category: "ai",
      desc: "A Retrieval-Augmented Generation system that combines semantic search indexing with generative models to answer queries based on custom document databases.",
      tags: ["Python", "NLP", "Vector DB", "LLM APIs"],
      link: "https://github.com/divitha2005-hub/rag-enterprise-assistant"
    },
    {
      id: 2,
      title: "AI Lab Agent",
      category: "ai",
      desc: "An autonomous researcher assistant that executes prompt-driven laboratory operations, query runs, and exports analytical summaries.",
      tags: ["Python", "PyTorch", "APIs", "Data Analytics"],
      link: "https://github.com/divitha2005-hub/interactive-ai-presenter"
    },
    {
      id: 3,
      title: "AgriSense AI",
      category: "ai",
      desc: "An AI-powered agricultural advisor system built during the STEMinHER Hackathon, predicting weather-soil analytics to advise localized crop strategies.",
      tags: ["Python", "Scikit-Learn", "Machine Learning", "HTML/CSS"],
      link: "https://github.com/divitha2005-hub/agrisense-ai-advisor"
    }
  ];

  return (
    <section id="projects" className="py-24 px-[5%] relative bg-slate-950/10">
      <div className="max-w-6xl w-full mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-left space-y-4">
          <span className="text-sm font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-4 py-1.5 rounded-full w-fit">My Work</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent tracking-tight leading-tight">Featured Engineering Projects</h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <a 
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between border border-white/5 transition-all duration-300 text-left group cursor-pointer"
            >
              {/* Visual Header / Gradient Box */}
              <div className="p-8 flex items-center justify-center relative min-h-[160px] bg-gradient-to-br from-indigo-950/80 to-cyan-950/40">
                <Code2 size={48} className="opacity-80 text-white z-10 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute top-4 right-4 font-mono text-[9px] text-slate-500/60">
                  {project.category.toUpperCase()} // MODULE
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6 flex-grow flex flex-col justify-between items-start space-y-4">
                <div className="space-y-3">
                  {/* Tags */}
                  <div className="flex gap-1.5 flex-wrap">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="text-[9px] font-bold tracking-wider uppercase bg-white/5 text-slate-400 px-2 py-0.5 rounded border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-lg font-bold font-heading text-slate-100 group-hover:text-cyan-400 transition-colors duration-200">{project.title}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{project.desc}</p>
                </div>

                {/* Footer Link Label */}
                <span className="flex items-center gap-1.5 text-xs font-semibold text-cyan-400 group-hover:text-white pt-2 transition-colors duration-200">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg> View GitHub Repo <ExternalLink size={12} />
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
