import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Play, Target } from 'lucide-react';
import logo from "../assets/nav.avif";
import Highlights from './Highlights';
import EsportsTeamShowcase from './EsportsTeamShowcase';
import Schedule from './Schedule';
import EsportsStats from './EsportsStats';
import EsportsSponsors from './EsportsSponsors';
import EsportsFooter from './EsportsFooter';


const BACKGROUND_ASSETS = [
  {
    url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070",
    title: "Cyber Clash Championship 2026",
    match: "RCB vs CSK"
  },
  {
    url: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070",
    title: "Battle Royale Masters",
    match: "MI vs RR"
  },
  {
    url: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=2070",
    title: "Valor Legends Cup",
    match: "LSG vs GT"
  }
];

const AUTOPLAY_INTERVAL = 2000; 


const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const EsportsHero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prevIndex) => (prevIndex + 1) % BACKGROUND_ASSETS.length);
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, []);


  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Tournaments', id: 'tournaments' },
    { label: 'Teams', id: 'teams' },
    { label: 'Schedule', id: 'schedule' },
    { label: 'Achievements', id: 'stats' }, 
    { label: 'Sponsors', id: 'sponsors' }
  ];

  return (
    <>
    <div id="home" className="min-h-screen bg-[#06070a] text-white font-montserrat selection:bg-cyan-500 selection:text-black overflow-x-hidden">
      
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-[#06070a]/90 backdrop-blur-md border-b border-cyan-500/10 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            <div className="flex items-center gap-2.5 cursor-pointer group">
              <img className='h-15 w-20' src={logo} alt="Nexus Branding Mark" />
            </div>

            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((item) => (
                <motion.a 
                  key={item.label} 
                  href={`#${item.id}`} 
                  whileHover={{ y: -2 }}
                  className="text-sm font-normal tracking-wider text-slate-400 hover:text-white transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-cyan-500 transition-all duration-300 group-hover:w-full" />
                </motion.a>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-6">
              <a 
                href="#footer"
                className="flex items-center gap-2 bg-cyan-500/5 hover:bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold text-cyan-400 tracking-wider transition-colors cursor-pointer"
              >
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></span>
                Register
              </a>
              
              <motion.a 
                href="#footer"
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(34, 211, 238, 0.4)' }} 
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 rounded-xl font-extrabold text-xs tracking-widest text-black shadow-[0_0_15px_rgba(34, 211, 238, 0.2)] uppercase inline-block text-center"
              >
                Contact
              </motion.a>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-slate-400 hover:text-white p-2 transition-colors">
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: 'auto' }} 
              exit={{ opacity: 0, height: 0 }} 
              transition={{ duration: 0.3 }}
              className="absolute top-full left-0 w-full bg-[#06070a] border-b border-cyan-500/10 lg:hidden overflow-hidden"
            >
              <div className="px-6 pt-4 pb-8 space-y-3 bg-[#06070a]/95 backdrop-blur-xl">
                {navLinks.map(item => (
                  <a 
                    key={item.label} 
                    href={`#${item.id}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-3 text-base font-normal tracking-wider text-slate-300 hover:text-white border-b border-slate-900"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-4 flex flex-col gap-4">
                  <a 
                    href="#footer"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 bg-cyan-500/5 border border-cyan-500/10 py-2.5 rounded-xl text-xs font-bold text-cyan-400"
                  >
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
                    REGISTRATIONS 
                  </a>
                  <a 
                    href="#footer"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full bg-cyan-500 text-black py-4 rounded-xl font-black uppercase tracking-wider text-sm text-center block"
                  >
                    Contact
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
        
        <div className="absolute inset-0 pointer-events-none z-0">
          <AnimatePresence mode="wait">
            <motion.img 
              key={bgIndex}
              src={BACKGROUND_ASSETS[bgIndex].url} 
              alt="Dynamic Arena Background" 
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 0.07, scale: 1.03 }}
              exit={{ opacity: 0, scale: 1.0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.07)_0%,transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_75%,rgba(59,130,246,0.04)_0%,transparent_50%)]" />
        
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293705_1px,transparent_1px),linear-gradient(to_bottom,#1f293705_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          animate="visible"
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid lg:grid-cols-12 gap-12 items-center py-16"
        >
          
          <div className="lg:col-span-7 text-center lg:text-left space-y-7">
            <motion.h1 
              variants={fadeInUp} 
              className="text-5xl sm:text-2xl lg:text-5xl font-black tracking-tighter uppercase leading-[0.92]"
            >
              Dominate the Arena <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(34,211,238,0.35)]"> Compete with the Best.</span>
            </motion.h1>

            <motion.h3 
              variants={fadeInUp} 
              className="text-xl sm:text-2xl lg:text-xl font-black tracking-tighter uppercase leading-[0.92]"
            >
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(34,211,238,0.35)]"> Join the ultimate esports community</span>
              <span className="text-white relative"> where elite teams battle for glory, massive prize pools, and championship titles.</span>
            </motion.h3>

            <motion.p 
              variants={fadeInUp} 
              className="text-slate-400 text-lg sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              Experience thrilling tournaments, live match updates, player rankings, and exclusive gaming events all in one place.
            </motion.p>

            <motion.div 
              variants={fadeInUp} 
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <motion.a 
                href="#footer"
                whileHover={{ scale: 1.03, boxShadow: '0 0 35px rgba(34, 211, 238, 0.45)' }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-600 px-9 py-5 rounded-xl font-bold tracking-wider text-xs uppercase text-black flex items-center justify-center gap-3 group transition-all duration-300"
              >
                Explore More
                <Play className="w-3.5 h-3.5 fill-black transition-transform group-hover:translate-x-1" />
              </motion.a>
            </motion.div>
          </div>

          <motion.div 
            variants={scaleUp} 
            className="lg:col-span-5 relative flex justify-center mt-12 lg:mt-0"
          >
            <div className="relative w-full max-w-[420px] aspect-square">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-3xl opacity-10 blur-3xl pointer-events-none" />
              
              <motion.div 
                animate={{ rotate: [0, 2.5, 0] }} 
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 border border-cyan-500/15 rounded-3xl rotate-2 scale-[0.97] pointer-events-none" 
              />

              <div className="absolute inset-0 bg-[#0b0c10] border border-slate-800/80 rounded-3xl p-8 shadow-2xl flex flex-col justify-between overflow-hidden group">
                <div className="absolute inset-0 z-0">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={bgIndex}
                      src={BACKGROUND_ASSETS[bgIndex].url} 
                      alt="Showcase Visual" 
                      initial={{ opacity: 0, scale: 1.15 }}
                      animate={{ opacity: 0.28, scale: 1.0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="w-full h-full object-cover" 
                    />
                  </AnimatePresence>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-[#0b0c10]/60 to-transparent pointer-events-none z-0" />

                <div className="relative z-10 space-y-3.5">
                  <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 px-3 py-1.5 rounded-full text-[10px] font-black text-red-500 tracking-widest animate-pulse w-fit">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> LIVE BROADCAST
                  </div>
                  
                  <div className="h-16 overflow-hidden relative">
                    <AnimatePresence mode="wait">
                      <motion.h3 
                        key={bgIndex}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="font-black text-2xl tracking-tight uppercase leading-snug text-white absolute inset-0"
                      >
                        {BACKGROUND_ASSETS[bgIndex].title}
                      </motion.h3>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between mt-10">
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl text-cyan-400">
                      <Target size={18} />
                    </div>
                    <div className="h-10 min-w-[130px] relative overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={bgIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ duration: 0.3 }}
                          className="absolute inset-0"
                        >
                          <p className="text-[9px] text-slate-500 font-extrabold uppercase tracking-widest">Active Match</p>
                          <p className="text-sm font-black uppercase text-slate-200 truncate">{BACKGROUND_ASSETS[bgIndex].match}</p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-center w-14 h-14">
                    <svg className="absolute w-full h-full transform -rotate-90 pointer-events-none z-10">
                      <motion.circle
                        key={bgIndex}
                        cx="28"
                        cy="28"
                        r="25"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="transparent"
                        className="text-cyan-500/40"
                        initial={{ strokeDasharray: "158", strokeDashoffset: "158" }}
                        animate={{ strokeDashoffset: "0" }}
                        transition={{ duration: AUTOPLAY_INTERVAL / 1000, ease: "linear" }}
                      />
                    </svg>

                    <motion.button 
                      whileHover={{ scale: 1.05, backgroundColor: '#22d3ee', color: '#000000', boxShadow: '0 0 20px rgba(34, 211, 238, 0.4)' }}
                      className="bg-white/10 backdrop-blur-sm border border-white/10 w-11 h-11 flex items-center justify-center rounded-full text-white transition-colors duration-200 z-20 relative"
                    >
                      <Play size={14} className="fill-current translate-x-[1px]" />
                    </motion.button>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </motion.div>
      </section>

    </div>
    <Highlights/>
    <EsportsTeamShowcase/>
    <Schedule/>
    <EsportsStats/>
    <EsportsSponsors/>
    
    <div id="footer">
      <EsportsFooter/>
    </div>
    </>
  );
};

export default EsportsHero;