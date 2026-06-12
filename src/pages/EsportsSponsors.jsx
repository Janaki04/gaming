import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowUpRight, Cpu, Layers, Radio, Zap } from 'lucide-react';

const ALPHA_SPONSORS = [
  { name: 'Red Bull Gaming', segment: 'Official GPU Partner', desc: 'Powering our tournament terminals with cutting-edge frame rates.', icon: Cpu },
  { name: 'Airtel', segment: 'Processor Infrastructure', desc: 'Powering high-capacity cluster computation rigs across circuits.', icon: Layers },
  { name: 'JIO', segment: 'Peripherals Matrix', desc: 'Equipping global pro-athletes with high-grade mechanical control.', icon: Zap }
];

const MARQUEE_BRANDS = [
  "AMD RADEON", "CORSAIR", "RAZER", "ASUS ROG", "MSI GAMING", 
  "BENQ ZOWIE", "SECRETLAB", "RED BULL", "HYPERX", "STEELSERIES"
];

const EsportsSponsors = () => {
  return (
    <section id="sponsors" className="py-28 bg-[#06070a] relative overflow-hidden text-white font-sans border-t border-slate-950">
      
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.03)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-start space-y-3 mb-20">
          <div className="flex text-start inline-flex items-center gap-2 text-cyan-400 font-black tracking-widest text-xs uppercase bg-cyan-500/5 border border-cyan-500/10 px-4 py-1.5 rounded-full mx-auto">
            <ShieldCheck size={13} /> Secure Network Ecosystem
          </div>
          <h2 className="text-start text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-none">
            Partners & <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Sponsors</span>
          </h2>
          <p className="flex text-start text-400 text-sm sm:text-base  mx-auto font-medium">
            Supported by global hardware innovators, infrastructure networks, and media conglomerates redefining interactive sports entertainment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {ALPHA_SPONSORS.map((sponsor, index) => {
            const IconComponent = sponsor.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, borderColor: 'rgba(34, 211, 238, 0.2)' }}
                className="bg-[#0b0c10] border border-slate-800/80 rounded-3xl p-8 relative overflow-hidden group flex flex-col justify-between shadow-2xl min-h-[260px] transition-all"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-2xl font-black tracking-tighter text-white block group-hover:text-cyan-400 transition-colors">
                      {sponsor.name}
                    </span>
                    <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-slate-500 group-hover:text-cyan-400 group-hover:border-slate-800 transition-colors">
                      <IconComponent size={18} />
                    </div>
                  </div>
                  
                  <div className="space-y-1.5">
                    <span className="block text-[10px] font-black text-cyan-500 tracking-wider uppercase">{sponsor.segment}</span>
                    <p className="text-slate-400 text-xs font-semibold leading-relaxed">{sponsor.desc}</p>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-900/60 mt-6 flex items-center justify-between text-[11px] font-black tracking-wider uppercase text-slate-500">
                  <span>Active Partnership</span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-cyan-400 transition-all duration-200" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="relative w-full border-y border-slate-900/60 bg-slate-950/40 py-8 overflow-hidden flex items-center mask-image-[linear-gradient(to_right,transparent_0%,#000_15%,#000_85%,transparent_100%)]">
        
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#06070a] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#06070a] to-transparent z-10 pointer-events-none" />

        <motion.div 
          animate={{ x: [0, -1500] }}
          transition={{ 
            x: { repeat: Infinity, repeatType: "loop", duration: 35, ease: "linear" }
          }}
          className="flex gap-20 items-center justify-start shrink-0 min-w-full"
        >
          {[...MARQUEE_BRANDS, ...MARQUEE_BRANDS].map((brand, idx) => (
            <span 
              key={idx} 
              className="text-sm font-black uppercase tracking-[0.25em] text-slate-600 hover:text-slate-400 cursor-default select-none whitespace-nowrap transition-colors"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 relative z-10 text-center">
        <p className="text-xs font-semibold text-slate-500">
          Interested in amplifying your brand equity across our premium demographic circles? 
          <span className="text-cyan-400 underline font-black ml-2 cursor-pointer uppercase tracking-wider hover:text-white transition-colors">
            Contact Franchise Relations
          </span>
        </p>
      </div>

    </section>
  );
};

export default EsportsSponsors;