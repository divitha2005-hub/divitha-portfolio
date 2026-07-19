import React from 'react';
import { Award, Trophy, ExternalLink, Calendar } from 'lucide-react';

const Achievements = () => {
  const achievementsData = [
    {
      id: 1,
      title: "University Merit Scholarships",
      subtitle: "Vellore Institute of Technology (VIT)",
      desc: "Awarded Merit Scholarship for outstanding academic performance and university ranking across consecutive years of M.Tech (Software Engineering).",
      type: "Academic Honors",
      icon: <Award size={22} />,
      links: [
        { label: "Year I Merit Certificate (PDF)", path: "/vit_merit_scholarship_year1.pdf" },
        { label: "Year II Merit Certificate (PDF)", path: "/vit_merit_scholarship_year2.pdf" },
        { label: "Year III Merit Certificate (PDF)", path: "/vit_merit_scholarship_year3.pdf" }
      ]
    },
    {
      id: 2,
      title: "Programme Representative",
      subtitle: "VIT School of Computer Science & Engineering",
      desc: "Served as the official Student Programme Representative for 2025-26. Led communication pipelines and successfully conducted major branch events.",
      type: "Leadership",
      icon: <Trophy size={22} />,
      links: [
        { label: "Appreciation Certificate (PDF)", path: "/vit_programme_representative_certificate.pdf" }
      ]
    },
    {
      id: 3,
      title: "STEMinHER Hackathon Winner",
      subtitle: "1st Place Winner (AI-based Agriculture)",
      desc: "Awarded first place for designing AgriSense AI, an advisory neural model mapping local soil analytics and weather data to optimized crop suggestions.",
      type: "Innovations",
      icon: <Trophy size={22} />,
      links: [
        { label: "Hackathon Winner Certificate (PDF)", path: "/steminher_hackathon_certificate.pdf" }
      ]
    }
  ];

  return (
    <section id="achievements" className="py-24 px-[5%] relative bg-slate-950/20">
      <div className="max-w-6xl w-full mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-left space-y-4">
          <span className="text-sm font-bold uppercase tracking-wider text-fuchsia-400 bg-fuchsia-500/10 px-4 py-1.5 rounded-full w-fit">Accolades</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading bg-gradient-to-r from-fuchsia-200 via-pink-200 to-indigo-200 bg-clip-text text-transparent tracking-tight leading-tight">Achievements & Honours</h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-fuchsia-300 to-pink-300 rounded-full"></div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievementsData.map((item) => (
            <div 
              key={item.id}
              className="glass-panel glass-panel-hover p-8 rounded-2xl border border-white/5 flex flex-col justify-between items-start text-left space-y-6 relative overflow-hidden group hover:border-fuchsia-500/20 transition-all duration-300"
            >
              <div className="space-y-4 w-full">
                {/* Icon & Type Badge */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 group-hover:scale-105 transition-transform duration-200">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase bg-white/5 text-slate-400 px-2 py-0.5 rounded border border-white/5">
                    {item.type}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-heading text-slate-100 group-hover:text-fuchsia-400 transition-colors duration-200">{item.title}</h3>
                  <h4 className="text-xs font-semibold text-indigo-300">{item.subtitle}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>

              {/* View Certificate Links (Multiple support) */}
              <div className="w-full pt-4 border-t border-white/5 mt-auto space-y-2.5">
                {item.links.map((lnk, idx) => (
                  <a 
                    key={idx}
                    href={lnk.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-cyan-400 hover:text-white flex items-center gap-1.5 transition-colors duration-200"
                  >
                    {lnk.label} <ExternalLink size={11} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
