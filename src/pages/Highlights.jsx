import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Calendar, Users, Eye, ArrowUpRight, Flame } from 'lucide-react';

const GAME_FILTERS = ['All Games', 'Violet Legends', 'Blue Legends', 'Yellow Legends'];

const HIGHLIGHT_EVENTS = [
  {
    id: 1,
    game: 'Violet Legends',
    title: 'Cyber Clash Championship 2026',
    prizePool: '$150,000',
    teamsCount: '16 Teams',
    status: 'Live',
    viewers: '240K Watching',
    date: 'June 11-15',
    img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600",
  },
  {
    id: 2,
    game: 'Blue Legends',
    title: 'Battle Royale Masters',
    prizePool: '$300,000',
    teamsCount: '8 Teams',
    status: 'Upcoming',
    viewers: 'Starts in 2h',
    date: 'June 18-20',
    img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600",
  },
  {
    id: 3,
    game: 'Yellow Legends',
    title: 'Valor Legends Cup',
    prizePool: '$85,000',
    teamsCount: '20 Squads',
    status: 'Completed',
    viewers: 'VOD Available',
    date: 'June 05-08',
    img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=600",
  },
  {
    id: 4,
    game: 'Yellow Legends',
    title: 'Cyber Clash Championship 2026',
    prizePool: '$25,000',
    teamsCount: '32 Teams',
    status: 'Upcoming',
    viewers: 'Registrations Open',
    date: 'July 02-05',
    img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=600",
  },
   {
    id: 5,
    game: 'Blue Legends',
    title: 'Battle Royale Masters',
    prizePool: '$300,000',
    teamsCount: '8 Teams',
    status: 'Upcoming',
    viewers: 'Starts in 2h',
    date: 'June 18-20',
    img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600",
  },
  {
    id: 6,
    game: 'Yellow Legends',
    title: 'Valor Legends Cup',
    prizePool: '$85,000',
    teamsCount: '20 Squads',
    status: 'Completed',
    viewers: 'VOD Available',
    date: 'June 05-08',
    img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } 
  },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
};

const Highlights = () => {
  const [activeFilter, setActiveFilter] = useState('All Games');

  const filteredEvents = activeFilter === 'All Games' 
    ? HIGHLIGHT_EVENTS 
    : HIGHLIGHT_EVENTS.filter(event => event.game === activeFilter);

  return (
    <section id="tournaments" className="py-28 bg-[#06070a] relative overflow-hidden text-white font-sans">
      
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-r from-cyan-500/5 to-blue-500/0 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-cyan-400 font-black tracking-widest text-xs uppercase bg-cyan-500/5 border border-cyan-500/10 px-4 py-1.5 rounded-full">
              <Trophy size={14} className="animate-pulse" /> Live Standings Arena
            </div>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-none">
              Tournament <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Highlights</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl font-medium">
              Track global tier tournaments, dynamic prize distributions, and watch ongoing match points as they happen.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 bg-slate-950/60 border border-slate-900 p-2 rounded-2xl w-fit mx-auto lg:mx-0">
            {GAME_FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`relative px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === filter ? 'text-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                {activeFilter === filter && (
                  <motion.div 
                    layoutId="activeFilterBg"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.div
                layout
                key={event.id}
                variants={cardVariants}
                whileHover={{ y: -6, borderColor: 'rgba(34, 211, 238, 0.25)' }}
                className="bg-[#0b0c10] border border-slate-800/80 rounded-3xl overflow-hidden group flex flex-col justify-between transition-colors duration-300 shadow-xl"
              >
                {/* Media Image Wrap with Overlays */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={event.img} 
                    alt={event.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-[#0b0c10]/40 to-transparent" />
                  
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-[10px] font-black tracking-widest px-3 py-1.5 rounded-lg uppercase">
                      {event.game}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4">
                    {event.status === 'Live' ? (
                      <span className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/30 px-3 py-1.5 rounded-lg text-[10px] font-black text-red-400 tracking-wider">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
                        LIVE
                      </span>
                    ) : event.status === 'Upcoming' ? (
                      <span className="flex items-center gap-1.5 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-lg text-[10px] font-black text-cyan-400 tracking-wider">
                        <Flame size={11} />
                        UPCOMING
                      </span>
                    ) : (
                      <span className="bg-slate-900/90 text-slate-500 border border-slate-800 px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider">
                        CONCLUDED
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-xs font-bold text-slate-300">
                    <Eye size={14} className={event.status === 'Live' ? 'text-red-400' : 'text-slate-500'} />
                    {event.viewers}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-start text-xl font-black uppercase tracking-tight leading-snug group-hover:text-cyan-400 transition-colors duration-200">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                      <div className="flex items-center gap-1"><Calendar size={13} /> {event.date}</div>
                      <div className="flex items-center gap-1"><Users size={13} /> {event.teamsCount}</div>
                    </div>
                  </div>

                  <div className="border-t border-slate-900 pt-5 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Prize Pool</p>
                      <p className="text-2xl font-black text-white tracking-tight">{event.prizePool}</p>
                    </div>

                    <motion.button 
                      whileTap={{ scale: 0.95 }}
                      className="bg-slate-900 border border-slate-800 text-slate-300 w-11 h-11 rounded-xl flex items-center justify-center group-hover:bg-cyan-500 group-hover:border-cyan-500 group-hover:text-black transition-all duration-300 shadow-md"
                    >
                      <ArrowUpRight size={18} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Highlights;