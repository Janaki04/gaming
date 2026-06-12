import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Trophy, Globe, Users, Flame, Percent, ArrowUpRight } from 'lucide-react';

const QUICK_METRICS = [
  { id: 1, label: 'Active Pro Athletes', total: '45+', icon: Users, tint: 'text-cyan-400' },
  { id: 2, label: 'Grand Championships', total: '18', icon: Trophy, tint: 'text-amber-400' },
  { id: 3, label: 'Global Fanbase Base', total: '2.4M', icon: Globe, tint: 'text-blue-400' },
  { id: 4, label: 'Matches Won 2026', total: '340', icon: Flame, tint: 'text-red-400' }
];

const DIVISION_ANALYTICS = [
  { game: 'Valorant Team', winRate: 78, tier: 'Radiant Tier', earnings: '$450K', strokeColor: '#22d3ee' },
  { game: 'Counter Strike 2', winRate: 71, tier: 'Major Elite Tier', earnings: '$620K', strokeColor: '#3b82f6' },
  { game: 'League of Legends', winRate: 68, tier: 'Challenger Tier', earnings: '$810K', strokeColor: '#6366f1' }
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const blockFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } }
};

const EsportsStats = () => {
  return (
    <section id="stats" className="py-28 bg-[#08090d] relative overflow-hidden text-white font-sans">
      
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.04)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293703_1px,transparent_1px)] bg-[size:5rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center lg:text-left space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 text-indigo-400 font-black tracking-widest text-xs uppercase bg-indigo-500/5 border border-indigo-500/10 px-4 py-1.5 rounded-full">
            <BarChart3 size={13} /> Live Analytics Dashboard
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-none">
            Achievements & <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">Records</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl font-medium">
            Review the historical track records, multi-divisional performance parameters, and cash rewards unlocked globally.
          </p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {QUICK_METRICS.map((metric) => {
            const IconComponent = metric.icon;
            return (
              <motion.div
                key={metric.id}
                variants={blockFadeIn}
                whileHover={{ y: -4, borderColor: 'rgba(99, 102, 241, 0.2)' }}
                className="bg-[#0b0c10] border border-slate-800/80 p-6 rounded-3xl relative overflow-hidden group shadow-xl transition-all"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">{metric.label}</span>
                    <span className="text-3xl sm:text-4xl font-black tracking-tight text-white block">{metric.total}</span>
                  </div>
                  <div className={`p-3 bg-slate-950 border border-slate-900 rounded-xl ${metric.tint} group-hover:border-slate-800 transition-colors`}>
                    <IconComponent size={20} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 bg-[#0b0c10] border border-slate-800/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl space-y-8"
          >
            <div className="space-y-2">
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Seasonal Win Rate Matrix</span>
              <h3 className="text-2xl font-black uppercase tracking-tight">Active Division Performance</h3>
            </div>

            <div className="space-y-6">
              {DIVISION_ANALYTICS.map((division, idx) => (
                <div key={idx} className="space-y-2 group">
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="font-black uppercase tracking-wide text-slate-200 group-hover:text-indigo-400 transition-colors">{division.game}</span>
                      <span className="text-xs text-slate-500 font-bold ml-3">[{division.tier}]</span>
                    </div>
                    <span className="font-mono font-black text-slate-300">{division.winRate}% WR</span>
                  </div>
                  
                  <div className="w-full bg-slate-950 border border-slate-900 h-3 rounded-full overflow-hidden p-[2px]">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${division.winRate}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.1 }}
                      style={{ backgroundColor: division.strokeColor }}
                      className="h-full rounded-full shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-900 flex flex-wrap items-center justify-between gap-4 text-xs font-bold text-slate-500">
              <p>Database synchronization frequency: <span className="text-emerald-400">Live Telemetry Active</span></p>
              <span className="text-slate-400 underline cursor-pointer hover:text-white transition-colors">Download Annual Report PDF</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 bg-gradient-to-b from-[#0f111a] to-[#0b0c10] border border-slate-800/80 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group shadow-2xl min-h-[400px]"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-2 relative z-10">
              <span className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-lg text-[10px] font-black text-indigo-400 tracking-wider uppercase">
                <Percent size={11} /> Franchise Value
              </span>
              <h3 className="text-2xl font-black uppercase tracking-tight pt-2 text-white">Cumulative Cash Stakes Won</h3>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">Aggregated earnings accumulated through first-place tournament placements globally.</p>
            </div>

            <div className="my-6 relative z-10">
              <span className="text-sm font-black text-slate-400 tracking-wide block uppercase">Total Valuation Unlocked</span>
              <span className="text-4xl sm:text-5xl font-black tracking-tight text-white mt-1 block bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                $1,880,000+
              </span>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,1)', color: '#000' }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-slate-950 border border-slate-800 text-slate-300 py-4 px-5 rounded-2xl text-xs font-black tracking-widest uppercase flex items-center justify-center gap-2.5 shadow-md transition-all relative z-10"
            >
              Explore Sponsorships <ArrowUpRight size={14} />
            </motion.button>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default EsportsStats;