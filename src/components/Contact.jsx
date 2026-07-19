import React, { useState } from 'react';
import { Mail, Copy, Check, Send, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const emailStr = "divitha.2005@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(emailStr)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formattedText = `Hi Divitha, my name is ${name} (${email}). Message: ${message}`;
    const smsUrl = `sms:+919515797711?body=${encodeURIComponent(formattedText)}`;
    window.location.href = smsUrl;
  };

  return (
    <section id="contact" className="py-24 px-[5%] relative">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-left space-y-4">
          <span className="text-sm font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-4 py-1.5 rounded-full w-fit">Connect</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent tracking-tight leading-tight">Start a Conversation</h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"></div>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side Info */}
          <div className="text-left space-y-8">
            <h3 className="text-2xl font-bold font-heading text-slate-200">Open to Collaborations and Internships</h3>
            <p className="text-slate-400 text-base leading-relaxed">
              I am currently looking for Software Engineering and Artificial Intelligence internship opportunities. If you have an open role or just want to talk tech, feel free to reach out!
            </p>

            <div className="space-y-6 pt-4">
              
              {/* Copyable Email box */}
              <div className="flex gap-4 items-center">
                <div className="p-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <Mail size={20} />
                </div>
                <div className="flex-grow">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Email Me</span>
                  <div className="flex items-center gap-2 mt-1 relative">
                    <span className="font-semibold text-slate-200 text-sm sm:text-base">{emailStr}</span>
                    <button 
                      onClick={handleCopy}
                      className="p-1 text-slate-400 hover:text-white transition-colors"
                      aria-label="Copy Email"
                    >
                      {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                    </button>
                    {copied && (
                      <span className="absolute -top-7 left-32 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                        Copied!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Phone number box */}
              <div className="flex gap-4 items-center">
                <div className="p-3 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Call / WhatsApp</span>
                  <a 
                    href="tel:+919515797711"
                    className="font-semibold text-slate-200 hover:text-cyan-400 transition-colors text-sm sm:text-base mt-1 block"
                  >
                    +91 9515797711
                  </a>
                </div>
              </div>

              {/* LinkedIn Row */}
              <div className="flex gap-4 items-center">
                <div className="p-3 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">LinkedIn Profile</span>
                  <a 
                    href="https://linkedin.com/in/gondu-divitha-b9733331" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-semibold text-slate-200 hover:text-cyan-400 transition-colors text-sm sm:text-base mt-1 block"
                  >
                    linkedin.com/in/gondu-divitha-b9733331
                  </a>
                </div>
              </div>

              {/* Location Row */}
              <div className="flex gap-4 items-center">
                <div className="p-3 rounded-full bg-slate-500/10 border border-slate-500/20 text-slate-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">University Campus</span>
                  <p className="font-semibold text-slate-300 text-sm sm:text-base mt-1">Vellore Institute of Technology, Vellore, IN</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Side Form */}
          <div className="glass-panel p-8 rounded-2xl shadow-xl border border-white/5">
            <h3 className="text-xl font-bold font-heading text-slate-200 mb-6 text-left">Send a Direct Message</h3>
            
            <form 
              className="space-y-4 text-left"
              onSubmit={handleFormSubmit}
            >
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Your Name</label>
                <input 
                  type="text" 
                  required 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg bg-slate-950/60 border border-white/5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all duration-200"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Your Email</label>
                <input 
                  type="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-slate-950/60 border border-white/5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all duration-200"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Message</label>
                <textarea 
                  required 
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Divitha, I saw your portfolio and..."
                  className="w-full px-4 py-3 rounded-lg bg-slate-950/60 border border-white/5 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all duration-200 resize-none"
                />
              </div>

              <button 
                type="submit" 
                className="w-full py-3.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300"
              >
                Send SMS Text <Send size={16} />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
