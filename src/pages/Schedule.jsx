import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Tv, Shield, Zap, Info, Clock } from 'lucide-react';

const TIMELINE_DAYS = [
  { id: 'day1', label: 'TODAY', date: 'JUNE 12' },
  { id: 'day2', label: 'TOMORROW', date: 'JUNE 13' },
  { id: 'day3', label: 'SUN', date: 'JUNE 14' }
];

const SCHEDULE_DATA = {
  day1: [
    {
      id: 101,
      time: '14:30',
      game: 'Valorant',
      tournament: 'Challengers Stage 1',
      teamA: { name: 'RCB', logoColor: 'from-cyan-500 to-blue-500' },
      teamB: { name: 'CSK', logoColor: 'from-purple-600 to-indigo-600' },
      status: 'Live',
      score: '1 : 0',
      streamUrl: '#'
    },
    {
      id: 102,
      time: '17:45',
      game: 'CS2',
      tournament: 'Challengers Stage 2',
      teamA: { name: 'GT', logoColor: 'from-amber-500 to-orange-600' },
      teamB: { name: 'MI', logoColor: 'from-emerald-500 to-teal-600' },
      status: 'Upcoming',
      score: 'VS',
      streamUrl: '#'
    },
    {
      id: 103,
      time: '21:00',
      game: 'LoL',
      tournament: 'Challengers Stage 3',
      teamA: { name: 'SRH', logoColor: 'from-red-500 to-rose-600' },
      teamB: { name: 'LST', logoColor: 'from-violet-500 to-fuchsia-600' },
      status: 'Upcoming',
      score: 'VS',
      streamUrl: '#'
    }
  ],
  day2: [
    {
      id: 201,
      time: '15:00',
      game: 'Valorant',
      tournament: 'Challengers Stage 3',
      teamA: { name: 'KKR', logoColor: 'from-emerald-500 to-teal-600' },
      teamB: { name: 'RCB', logoColor: 'from-cyan-500 to-blue-500' },
      status: 'Upcoming',
      score: 'VS',
      streamUrl: '#'
    },
    {
      id: 202,
      time: '19:30',
      game: 'LoL',
      tournament: 'Nexus Pro League',
      teamA: { name: 'CSK', logoColor: 'from-purple-600 to-indigo-600' },
      teamB: { name: 'MI', logoColor: 'from-red-500 to-rose-600' },
      status: 'Upcoming',
      score: 'VS',
      streamUrl: '#'
    }
  ],
  day3: [
    {
      id: 301,
      time: '16:00',
      game: 'CS2',
      tournament: 'Grand Finale Open',
      teamA: { name: 'KKR', logoColor: 'from-violet-500 to-fuchsia-600' },
      teamB: { name: 'DD', logoColor: 'from-amber-500 to-orange-600' },
      status: 'Upcoming',
      score: 'VS',
      streamUrl: '#'
    }
  ]
};

const listVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const rowVariants = {
  hidden: { opacity: 0, x: -15 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, x: 15, transition: { duration: 0.2 } }
};

const Schedule = () => {
  const [activeDay, setActiveDay] = useState('day1');

  return (
    <section id="schedule" className="py-28 bg-[#06070a] relative overflow-hidden text-white font-sans">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/5 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-cyan-400 font-black tracking-widest text-xs uppercase bg-cyan-500/5 border border-cyan-500/10 px-4 py-1.5 rounded-full">
              <Calendar size={13} /> Live Fixtures Desk
            </div>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-none">
              Game <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Schedule</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl font-medium">
              Don't miss a beat. Check active broadcasts, global kickoff matrix timelines, and catch game-ready scoreboards.
            </p>
          </div>

          <div className="flex items-center justify-center gap-1.5 bg-slate-950/80 border border-slate-900 p-1.5 rounded-2xl w-fit mx-auto md:mx-0">
            {TIMELINE_DAYS.map((day) => (
              <button
                key={day.id}
                onClick={() => setActiveDay(day.id)}
                className={`relative px-5 py-2.5 rounded-xl transition-all duration-300 flex flex-col items-center min-w-[85px] ${
                  activeDay === day.id ? 'text-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                {activeDay === day.id && (
                  <motion.div 
                    layoutId="activeScheduleTabBg"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10 text-[11px] font-black tracking-wider uppercase leading-none">{day.label}</span>
                <span className={`relative z-10 text-[9px] font-bold mt-1 tracking-tight ${activeDay === day.id ? 'text-slate-900' : 'text-slate-500'}`}>{day.date}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#0b0c10] border border-slate-800/80 rounded-3xl overflow-hidden shadow-2xl">
          {/* Header Row Descriptor (Desktop Only) */}
          <div className="hidden lg:grid grid-cols-12 gap-4 px-8 py-4 bg-slate-950/50 border-b border-slate-900 text-[10px] font-black text-slate-500 tracking-widest uppercase">
            <div className="col-span-2">KICKOFF TIME</div>
            <div className="col-span-3">TOURNAMENT MATRICES</div>
            <div className="col-span-5 text-center">MATCHUP</div>
            <div className="col-span-2 text-right">BROADCAST DETECT</div>
          </div>

          <motion.div 
            variants={listVariants}
            initial="hidden"
            animate="visible"
            key={activeDay}
            className="divide-y divide-slate-900/60"
          >
            <AnimatePresence mode="popLayout">
              {SCHEDULE_DATA[activeDay]?.map((match) => (
                <motion.div
                  variants={rowVariants}
                  key={match.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center px-6 sm:px-8 py-6 hover:bg-slate-900/20 transition-colors group"
                >
                  <div className="col-span-1 lg:col-span-2 flex lg:flex-col items-center lg:items-start justify-between border-b lg:border-b-0 border-slate-900 pb-3 lg:pb-0">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-slate-500 group-hover:text-cyan-400 transition-colors" />
                      <span className="text-xl font-black text-white tracking-tight">{match.time}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-bold tracking-wider lg:mt-0.5 uppercase">GMT +5:30</span>
                  </div>

                  <div className="col-span-1 lg:col-span-3 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-slate-950 border border-slate-800 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider text-cyan-400">
                        {match.game}
                      </span>
                    </div>
                    <p className="text-sm font-extrabold text-slate-300 uppercase truncate tracking-wide">{match.tournament}</p>
                  </div>

                  <div className="col-span-1 lg:col-span-5 flex items-center justify-between sm:justify-center gap-4 sm:gap-8 bg-slate-950/30 lg:bg-transparent p-4 lg:p-0 rounded-2xl border border-slate-900 lg:border-0">
                    {/* Team Left */}
                    <div className="flex items-center gap-3 w-1/3 justify-end text-right">
                      <span className="text-xs sm:text-sm font-black tracking-tight text-slate-200 uppercase truncate">{match.teamA.name}</span>
                      <div className={`w-3.5 h-3.5 rounded bg-gradient-to-br ${match.teamA.logoColor} shrink-0 shadow-[0_0_10px_rgba(0,0,0,0.5)]`} />
                    </div>

                    <div className={`px-4 py-1.5 rounded-xl font-mono text-xs font-black min-w-[65px] text-center border transition-all ${
                      match.status === 'Live'
                        ? 'bg-red-500/10 border-red-500/30 text-red-400 animate-pulse'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}>
                      {match.score}
                    </div>

                    <div className="flex items-center gap-3 w-1/3 justify-start text-left">
                      <div className={`w-3.5 h-3.5 rounded bg-gradient-to-br ${match.teamB.logoColor} shrink-0 shadow-[0_0_10px_rgba(0,0,0,0.5)]`} />
                      <span className="text-xs sm:text-sm font-black tracking-tight text-slate-200 uppercase truncate">{match.teamB.name}</span>
                    </div>
                  </div>

                  <div className="col-span-1 lg:col-span-2 flex items-center justify-between lg:justify-end gap-4">
                    {match.status === 'Live' ? (
                      <span className="flex items-center gap-1.5 text-[9px] font-black text-red-400 tracking-widest uppercase border border-red-500/20 bg-red-500/5 px-2.5 py-1 rounded-lg">
                        <Zap size={10} className="fill-current" /> LIVE NOW
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[9px] font-black text-slate-500 tracking-widest uppercase">
                        <Info size={10} /> SCHEDULED
                      </span>
                    )}

                    <motion.a
                      href={match.streamUrl}
                      whileHover={{ scale: 1.05, backgroundColor: '#1e293b' }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-3 rounded-xl border flex items-center justify-center transition-all ${
                        match.status === 'Live'
                          ? 'bg-cyan-500 border-cyan-400 text-black hover:bg-cyan-400'
                          : 'bg-slate-950 border-slate-800/80 text-slate-400'
                      }`}
                    >
                      <Tv size={15} className={match.status === 'Live' ? 'fill-current' : ''} />
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Schedule;