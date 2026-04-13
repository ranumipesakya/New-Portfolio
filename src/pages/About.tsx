import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Languages, Sparkles } from 'lucide-react';

const variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.1 } },
  exit: { opacity: 0 }
};

const About = () => {
  const skills = [
    { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Dart"] },
    { category: "Backend & DB", items: ["Java", "Python", "C", "MongoDB", "MySQL", "Firebase"] },
    { category: "Tools & Other", items: ["Jira", "Jupyter", "Software Testing", "UI/UX", "Git"] }
  ];

  const education = [
    {
      title: "BSc (Hons) Computer Science",
      org: "NSBM Green University / Plymouth University (UK)",
      year: "2026 - PRESENT",
      details: "Focused on core computing, data structures, and software engineering."
    },
    {
      title: "Foundation Programming in Computing",
      org: "NSBM Green University",
      year: "2022 - 2023",
      details: "Initiation into algorithmic thinking and programming fundamentals."
    },
    {
      title: "G.C.E Ordinary Level",
      org: "Matale International School",
      year: "2022",
      details: "7 A Passes, 1 B Pass, 1 C Pass"
    }
  ];

  const certifications = [
    "Python for Beginners – Moratuwa University (2023)",
    "Web Design for Beginners – Moratuwa University (2023)",
    "ReactJS for Beginners – Simplilearn SkillUp (2025)",
    "Software Testing/QA – LinkedIn (2026)"
  ];

  return (
    <motion.main 
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="container mx-auto px-6 py-20"
    >
      {/* Profile Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
        <div className="lg:col-span-7">
          <motion.div variants={variants} className="flex items-center gap-3 mb-6">
            <Sparkles className="text-primary w-5 h-5" />
            <span className="text-sm font-bold tracking-[0.3em] text-primary uppercase">Profile Overview</span>
          </motion.div>
          <motion.h2 variants={variants} className="text-4xl md:text-5xl font-black mb-8 leading-tight">
            Energetic learner, dedicated to <span className="text-gradient">Computer Science</span> progress.
          </motion.h2>
          <motion.p variants={variants} className="text-xl text-white/50 leading-relaxed mb-8">
            I am a self-motivated and responsible individual looking forward to contributing to 
            the development of solutions for organizational progress while gaining considerable 
            practical experience in Software Quality Assurance and Development.
          </motion.p>
          
          {/* Soft Skills & Languages */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {["Communication", "Team Work", "Problem Solving", "Time Management"].map(skill => (
               <div key={skill} className="glass p-4 rounded-2xl text-center text-[10px] font-bold uppercase tracking-wider text-white/60">
                 {skill}
               </div>
             ))}
          </div>
        </div>
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="w-full max-w-sm aspect-[4/5] bg-gradient-to-br from-primary/10 to-accent/10 rounded-[60px] border border-white/5 relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] -z-10 rounded-full" />
            <img 
              src="/image.jpg" 
              alt="Ranumi Pesakya" 
              className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="mb-24">
        <h3 className="text-3xl font-bold mb-12 flex items-center gap-4">
          <BookOpen className="text-primary" /> Technical Mastery
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((group, i) => (
            <motion.div 
              key={i} 
              variants={variants}
              className="glass p-8 rounded-[40px] border-t border-white/10"
            >
              <h4 className="text-xl font-bold mb-6 text-primary">{group.category}</h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map(item => (
                  <span key={item} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Education Timeline */}
        <div>
          <h3 className="text-3xl font-bold mb-12 flex items-center gap-4">
            <GraduationCap className="text-primary" /> Education
          </h3>
          <div className="space-y-12">
            {education.map((edu, i) => (
              <motion.div key={i} variants={variants} className="relative pl-8 border-l border-white/10">
                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-bold text-primary mb-2 block">{edu.year}</span>
                <h4 className="text-xl font-bold mb-1">{edu.title}</h4>
                <p className="text-white/40 text-sm mb-3">{edu.org}</p>
                <p className="text-white/30 text-xs">{edu.details}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications & Languages */}
        <div>
          <h3 className="text-3xl font-bold mb-12 flex items-center gap-4">
            <Award className="text-primary" /> Recognition
          </h3>
          <div className="space-y-4 mb-20">
            {certifications.map((cert, i) => (
              <motion.div key={i} variants={variants} className="glass p-6 rounded-2xl flex items-center gap-4 hover:border-primary/30 transition-all group">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20">
                  <Award className="text-primary w-5 h-5" />
                </div>
                <p className="text-sm font-medium opacity-70">{cert}</p>
              </motion.div>
            ))}
          </div>

          <h3 className="text-3xl font-bold mb-8 flex items-center gap-4">
            <Languages className="text-primary" /> Languages
          </h3>
          <div className="flex gap-4">
            <div className="glass px-6 py-4 rounded-2xl flex-1 text-center">
              <span className="text-lg font-bold">English</span>
              <p className="text-[10px] opacity-40 uppercase tracking-widest">Professional</p>
            </div>
            <div className="glass px-6 py-4 rounded-2xl flex-1 text-center">
              <span className="text-lg font-bold">Sinhala</span>
              <p className="text-[10px] opacity-40 uppercase tracking-widest">Native</p>
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
};

export default About;
