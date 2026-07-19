import React from 'react';
import { Calendar, Briefcase, ExternalLink, Award } from 'lucide-react';

const Experience = () => {
  const timelineData = [
    {
      role: "AI Engineer Intern",
      company: "Tech Mahindra",
      duration: "June 2026 — Present",
      desc: "Designed and optimized an intelligent-lab demo agent. Developed autonomous workspace pipelines to parse complex logs, interact with system APIs, and automate laboratory test routines.",
      type: "work",
      projectLink: "https://github.com/divitha2005-hub/interactive-ai-presenter"
    },
    {
      role: "AI & Cloud Technologies Intern",
      company: "PSR IT Services Pvt Ltd",
      duration: "May 2026 — June 2026",
      desc: "Developed and integrated Retrieval-Augmented Generation (RAG) modules, prompt designs, and semantic document search loaders. Engineered cloud resource groups and scaled deployment groups across AWS and Microsoft Azure.",
      type: "work",
      certificateLink: "/psrit_internship_certificate.pdf",
      projectLink: "https://github.com/divitha2005-hub/rag-enterprise-assistant"
    },
    {
      role: "Data Science Intern",
      company: "Persevex",
      duration: "May 2026 — June 2026",
      desc: "Conducted data science analysis, pipeline structuring, and tabular preprocessing using Pandas, NumPy, and Scikit-learn. Formulated regression analytics forecasts and data dashboard reports.",
      type: "work",
      certificateLink: "/persevex_internship_certificate.pdf",
      projectLink: "https://github.com/divitha2005-hub/agrisense-ai-advisor"
    },
    {
      role: "Generative AI Certification",
      company: "IBM Developer Skills Network (IBMCE)",
      duration: "July 2026",
      desc: "Completed certification curriculum covering Prompt Engineering foundations, Large Language Models (LLMs) concepts, and enterprise Generative AI solution architectures.",
      type: "certification",
      certificateLink: "/ibm_generative_ai_certificate.pdf",
      projectLink: "https://courses.ibmcep.cognitiveclass.ai/certificates/49c0d22107f44280b2381f5869d4ad76"
    }
  ];

  return (
    <section id="experience" className="py-24 px-[5%] relative">
      <div className="max-w-6xl w-full mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-left space-y-4">
          <span className="text-sm font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-4 py-1.5 rounded-full w-fit">Timeline</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent tracking-tight leading-tight">Industry Experience</h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"></div>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/5 ml-4 sm:ml-6 space-y-12">
          {timelineData.map((item, idx) => (
            <div key={idx} className="relative pl-8 sm:pl-10 text-left group">
              
              {/* Vertical Path Icon Node */}
              <div className="absolute -left-[18px] top-1.5 w-9 h-9 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/50 transition-colors duration-300">
                {item.type === 'certification' ? <Award size={16} /> : <Briefcase size={16} />}
              </div>

              {/* Box Content */}
              <div className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 space-y-3 relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold font-heading tracking-wide px-2.5 py-1 rounded bg-white/5 border border-white/5 text-slate-400 flex items-center gap-1.5">
                    <Calendar size={12} /> {item.duration}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    {item.type === 'certification' ? 'Certification' : 'Internship'}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold font-heading text-slate-100">{item.role}</h3>
                <h4 className="text-sm font-semibold text-indigo-400">{item.company}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>

                {/* Certificate & Project Links */}
                {(item.certificateLink || item.projectLink) && (
                  <div className="flex flex-wrap gap-4 pt-3 border-t border-white/5 mt-4">
                    {item.certificateLink && (
                      <a 
                        href={item.certificateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-cyan-400 hover:text-white flex items-center gap-1.5 transition-colors duration-200"
                      >
                        {item.type === 'certification' ? 'View Certificate PDF' : 'View Internship Certificate'} <ExternalLink size={12} />
                      </a>
                    )}
                    {item.projectLink && (
                      <a 
                        href={item.projectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors duration-200"
                      >
                        {item.type === 'certification' ? 'Verify Credential' : 'View Project Code'} <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
