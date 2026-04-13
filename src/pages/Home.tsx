import { motion } from 'framer-motion';
import { Code2, Cpu, Globe, Rocket, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const homeVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.15 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
};

const Home = () => {
  return (
    <motion.main 
      variants={homeVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="container mx-auto px-6 py-12 flex flex-col items-center text-center justify-center min-h-[85vh] relative overflow-hidden"
    >
      {/* Dynamic Background Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute -z-10 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -top-20 -left-20"
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          rotate: [0, -90, 0],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute -z-10 w-[500px] h-[500px] bg-accent/15 rounded-full blur-[100px] -bottom-20 -right-20"
      />

      <motion.div variants={homeVariants} className="mb-8 relative">
        <div className="absolute inset-0 bg-primary blur-3xl opacity-20 scale-150" />
        <span className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold glass border border-primary/20 text-primary">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          AVAILABLE FOR INTERNSHIP
        </span>
      </motion.div>

      <motion.h1 
        variants={homeVariants}
        className="text-6xl md:text-9xl font-black mb-6 tracking-tight flex flex-col items-center"
      >
        <span className="text-white">QUALITY</span>
        <span className="text-gradient -mt-4">ASSURANCE</span>
      </motion.h1>

      <motion.p 
        variants={homeVariants}
        className="max-w-2xl text-lg md:text-xl text-white/60 mb-10 leading-relaxed"
      >
        Hi, I'm <span className="text-white font-bold">Ranumi Pesakya</span>. A dedicated BSc (Hons) Computer Science 
        student at NSBM Green University focused on software testing, web development, and building robust digital solutions.
      </motion.p>

      <motion.div variants={homeVariants} className="flex flex-wrap justify-center gap-6 mb-24">
        <Link to="/projects">
          <button className="group relative px-10 py-5 bg-white text-black font-black rounded-2xl hover:scale-105 transition-all overflow-hidden shadow-2xl shadow-primary/20">
            <span className="relative z-10 flex items-center gap-2 italic">VIEW PROJECTS <Rocket className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /></span>
          </button>
        </Link>
        <Link to="/contact">
          <button className="px-10 py-5 glass font-bold rounded-2xl hover:border-primary/50 transition-all text-white/80 hover:text-white">
            GET IN TOUCH
          </button>
        </Link>
        <a href="/CV-Ranumi-Pesakya.pdf" download className="flex items-center gap-2 px-6 py-5 glass font-bold rounded-2xl hover:bg-white/5 transition-all group">
          <span className="opacity-60 group-hover:opacity-100 transition-opacity whitespace-nowrap">DOWNLOAD CV</span>
        </a>
      </motion.div>

      <motion.div variants={homeVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        <div className="glass p-10 rounded-[40px] text-left group hover:bg-white/5 transition-all relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <ShieldCheck className="w-24 h-24" />
          </div>
          <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <ShieldCheck className="text-primary w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold mb-3">Testing & QA</h3>
          <p className="text-white/40 leading-relaxed">Systematic approach to software testing, including manual and automated methodologies.</p>
        </div>
        
        <div className="glass p-10 rounded-[40px] text-left group hover:bg-white/5 transition-all relative overflow-hidden border-accent/20">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Zap className="w-24 h-24" />
          </div>
          <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Zap className="text-accent w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold mb-3">Front-End Dev</h3>
          <p className="text-white/40 leading-relaxed">Crafting responsive and high-performance interfaces using React, Tailwind, and Flutter.</p>
        </div>

        <div className="glass p-10 rounded-[40px] text-left group hover:bg-white/5 transition-all relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Cpu className="w-24 h-24" />
          </div>
          <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Cpu className="text-white/60 w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold mb-3">Scalable Logic</h3>
          <p className="text-white/40 leading-relaxed">Applying OOP concepts and data persistence logic in Java and MongoDB applications.</p>
        </div>
      </motion.div>
    </motion.main>
  );
};

export default Home;
