import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Target, Star, Play, MessageSquare, Globe, Award, ChevronRight } from 'lucide-react';

const FILTER_CATEGORIES = ['All', 'Violet Legends', 'Blue Legends', 'Yellow Legends'];

const ROSTER_DATA = [
  {
    id: 1,
    alias: 'VALKYRIE',
    fullName: 'Elena Rostova',
    role: 'IGL / Duelist',
    game: 'Violet Legends',
    rating: '4.95',
    mvps: '14',
    img: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=400',
    streamUrl: '#',
    communityUrl: '#'
  },
  {
    id: 2,
    alias: 'CHRONO',
    fullName: 'Marcus Vance',
    role: 'Main Awper',
    game: 'Violet Legends',
    rating: '4.88',
    mvps: '9',
    img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400',
    streamUrl: '#',
    communityUrl: '#'
  },
  {
    id: 3,
    alias: 'ZEPHYR',
    fullName: 'Lee Min-Soo',
    role: 'Mid Laner',
    game: 'Blue Legends',
    rating: '4.91',
    mvps: '12',
    img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=400',
    streamUrl: '#',
    communityUrl: '#'
  },
  {
    id: 4,
    alias: 'HYDRA',
    fullName: 'Sarah Jenkins',
    role: 'Flex Support',
    game: 'Yellow Legends',
    rating: '4.79',
    mvps: '6',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400',
    streamUrl: '#',
    communityUrl: '#'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 15 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] }
  },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
};

const EsportsTeamShowcase = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);

  const filteredRoster = activeTab === 'All' 
    ? ROSTER_DATA 
    : ROSTER_DATA.filter(player => player.game === activeTab);

  return (
    <section id="teams" className="py-28 bg-[#08090d] relative overflow-hidden text-white font-sans">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-l from-blue-500/5 to-transparent rounded-full blur-[160px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="text-center lg:text-left space-y-3">
            <div className="inline-flex items-center gap-2 text-blue-400 font-black tracking-widest text-xs uppercase bg-blue-500/5 border border-blue-500/10 px-4 py-1.5 rounded-full">
              <Users size={14} /> Elite Franchise Operations
            </div>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-none">
              Team <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent"> Players</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl font-medium">
              Meet the professional tactical operators and mechanical prodigies commanding the digital battlefield under the Nexus flag.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 bg-slate-950/80 border border-slate-900 p-1.5 rounded-2xl w-fit mx-auto lg:mx-0">
            {FILTER_CATEGORIES.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                  activeTab === tab ? 'text-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTeamTabBg"
                    className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 bg-[#0b0c10] border border-slate-800/80 rounded-3xl p-8 relative overflow-hidden group shadow-2xl flex flex-col justify-between min-h-[460px]"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors duration-500" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_40%,#0b0c10_95%)] z-10 pointer-events-none" />
            
            <div className="relative z-20 space-y-6">
              <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-blue-400 group-hover:border-blue-500/30 transition-colors">
                <Award size={28} />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-3xl font-black uppercase tracking-tight">Shadow Titans</h3>
                <p className="text-sm font-semibold text-blue-400 tracking-wider uppercase">Global Multi-Gaming Club</p>
              </div>

              <p className="text-sm text-slate-400 font-medium leading-relaxed">
                Established as an elite competitive foundation, our divisions hold reigning championship titles across major international circuits. We breed pure strategic execution.
              </p>
            </div>

            <div className="relative z-20 space-y-4 pt-8 border-t border-slate-900/60">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950/40 border border-slate-900 p-4 rounded-xl">
                  <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Trophy Titles</span>
                  <span className="text-xl font-black text-white">26 Gold</span>
                </div>
                <div className="bg-slate-950/40 border border-slate-900 p-4 rounded-xl">
                  <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Win Rate</span>
                  <span className="text-xl font-black text-emerald-400">74.2%</span>
                </div>
              </div>

              <motion.button 
                whileHover={{ gap: '12px', borderColor: 'rgba(59, 130, 246, 0.4)' }}
                className="w-full bg-slate-950 border border-slate-800 py-3.5 px-5 rounded-xl text-xs font-black tracking-widest uppercase flex items-center justify-center gap-2 text-slate-300 transition-all"
              >
                View Division Standings <ChevronRight size={14} className="text-blue-400" />
              </motion.button>
            </div>
          </motion.div>

          <motion.div 
            layout
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="lg:col-span-8 grid sm:grid-cols-2 gap-6 w-full relative"
          >
            <AnimatePresence mode="popLayout">
              {filteredRoster.map((player) => (
                <motion.div
                  layout
                  key={player.id}
                  variants={itemVariants}
                  onMouseEnter={() => setHoveredId(player.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  whileHover={{ borderColor: 'rgba(59, 130, 246, 0.2)' }}
                  className="bg-[#0b0c10] border border-slate-800/80 rounded-3xl p-5 relative flex items-center gap-5 overflow-hidden group shadow-xl transition-colors duration-300 h-fit"
                >
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex-shrink-0 z-10">
                    <img 
                      src={player.img} 
                      alt={player.alias} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 pointer-events-none" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                  </div>

                  <div className="flex-1 space-y-3 relative z-10">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black text-blue-400 tracking-wider uppercase block">
                          {player.role}
                        </span>
                        <span className="bg-slate-900 border border-slate-800 text-[9px] text-slate-400 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                          {player.game}
                        </span>
                      </div>
                      <h4 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight leading-none mt-1.5 group-hover:text-blue-400 transition-colors">
                        {player.alias}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">{player.fullName}</p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-bold border-t border-slate-900/80 pt-2.5">
                      <div className="flex items-center gap-1 text-slate-400">
                        <Star size={13} className="text-yellow-500 fill-yellow-500" />
                        {player.rating}
                      </div>
                      <div className="flex items-center gap-1 text-slate-400">
                        <Target size={13} className="text-slate-600" />
                        {player.mvps} MVPs
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {hoveredId === player.id && (
                      <motion.div 
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="absolute inset-y-0 right-0 w-16 bg-gradient-to-b from-blue-600 to-indigo-600 border-l border-blue-500 flex flex-col items-center justify-center gap-5 z-20 shadow-2xl"
                      >
                        <motion.a 
                          whileHover={{ scale: 1.2 }}
                          href={player.streamUrl} 
                          className="text-white hover:text-black transition-colors"
                        >
                          <Play size={15} className="fill-current" />
                        </motion.a>
                        <motion.a 
                          whileHover={{ scale: 1.2 }}
                          href={player.communityUrl} 
                          className="text-white hover:text-black transition-colors"
                        >
                          <MessageSquare size={15} />
                        </motion.a>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default EsportsTeamShowcase;