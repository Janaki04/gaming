import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, ArrowUpRight, ShieldCheck, Play, MessageSquare, Globe, Heart, User, Mail } from 'lucide-react';
import logo from "../assets/nav.avif"


const FOOTER_LINKS = {
  Organization: [
    { label: 'About Club', href: '#about' },
    { label: 'Active Roster', href: '#teams' },
    { label: 'Sponsorships', href: '#sponsors' },
    { label: 'Press Kit', href: '#' }
  ],
  Tournaments: [
    { label: 'Fixtures Deck', href: '#schedule' },
    { label: 'Live Telemetry', href: '#stats' },
    { label: 'Highlight Reels', href: '#tournaments' },
    { label: 'Rules & Terms', href: '#' }
  ],
  Community: [
    { label: 'Merchandise Shop', href: '#' },
    { label: 'Fan Forums', href: '#' },
    { label: 'Discord Server', href: '#' },
    { label: 'Support Ticket', href: '#' }
  ]
};

const EsportsFooter = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim() && formData.email.trim()) {
      setSubmitted(true);
      setFormData({ name: '', email: '' });
      // Reset success message after a few seconds
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <footer className="bg-[#050608] text-white font-sans relative overflow-hidden border-t border-slate-900/80">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5">
            <img className='h-15 w-20' src={logo}/>
            </div>
            <p className="text-start text-xs text-slate-500 font-semibold leading-relaxed max-w-sm">
              Commanding the digital competitive frontier through high-fidelity operational tactics and multi-title pro franchise engineering.
            </p>
            
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 bg-slate-950 border border-slate-900 rounded-xl flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-slate-800 transition-all">
                <Play size={14} className="fill-current" />
              </a>
              <a href="#" className="w-9 h-9 bg-slate-950 border border-slate-900 rounded-xl flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-slate-800 transition-all">
                <MessageSquare size={14} />
              </a>
              <a href="#" className="w-9 h-9 bg-slate-950 border border-slate-900 rounded-xl flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-slate-800 transition-all">
                <Globe size={14} />
              </a>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-3 gap-6 w-full">
            {Object.entries(FOOTER_LINKS).map(([category, links], idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-start text-[10px] font-black text-slate-400 tracking-widest uppercase">{category}</h4>
                <ul className="space-y-2.5 text-xs font-semibold">
                  {links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <a href={link.href} className="text-slate-500 hover:text-white flex items-center gap-1 group transition-colors">
                        {link.label}
                        <ArrowUpRight size={11} className="opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="md:col-span-3 space-y-4 w-full">
            <h4 className="text-start text-[10px] font-black text-cyan-400 tracking-widest uppercase flex items-center gap-1.5">
              <ShieldCheck size={12} /> Connect with
            </h4>
            
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-950 border border-emerald-500/20 p-4 rounded-xl text-center"
              >
                <p className="text-start text-xs font-black text-emerald-400 uppercase tracking-wide">Signal Transmitted</p>
                <p className="text-start text-[11px] text-slate-400 font-medium mt-1">Our dispatch team will handshake shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-2">
                <div className="relative flex items-center bg-slate-950 border border-slate-900 rounded-xl focus-within:border-cyan-500/30 transition-all p-1">
                  <User size={13} className="text-slate-600 ml-3 absolute left-1 pointer-events-none" />
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="NAME"
                    required
                    className="bg-transparent border-0 pl-9 pr-3 py-2 w-full text-[11px] font-bold text-white tracking-wider placeholder-slate-600 focus:outline-none focus:ring-0 uppercase"
                  />
                </div>

                <div className="relative flex items-center bg-slate-950 border border-slate-900 rounded-xl focus-within:border-cyan-500/30 transition-all p-1">
                  <Mail size={13} className="text-slate-600 ml-3 absolute left-1 pointer-events-none" />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="EMAIL"
                    required
                    className="bg-transparent border-0 pl-9 pr-3 py-2 w-full text-[11px] font-bold text-white tracking-wider placeholder-slate-600 focus:outline-none focus:ring-0 uppercase"
                  />
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02, backgroundColor: '#22d3ee', color: '#000' }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-slate-900 border border-slate-800 text-slate-300 font-black text-[10px] tracking-widest uppercase py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
                >
                 Send <Send size={11} className="fill-current" />
                </motion.button>
              </form>
            )}
          </div>

        </div>
      </div>

      <div className="bg-slate-950/60 border-t border-slate-900/60 py-6 text-xs text-slate-600 font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 ESPORTS INC. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-1">
            <span>Engineered with</span>
            <Heart size={11} className="text-red-500 fill-current animate-pulse mx-0.5" />
            <span>for competitive pipelines.</span>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default EsportsFooter;