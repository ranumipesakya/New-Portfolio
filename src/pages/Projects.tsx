import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, Target, Code, Database, Layout, Activity, ShoppingBag, Map } from 'lucide-react';

const projects = [
  {
    title: "BoneScan AI: Fracture Detection",
    description: "An advanced medical AI application using Python (3 different models) and Flask to detect bone fractures from X-ray uploads. Features a physiotherapy portal with integrated video guidance and an admin panel for exercise management.",
    tags: ["React", "Python", "Flask", "MongoDB", "AI/ML"],
    category: "AI & Healthcare",
    icon: <Activity className="w-5 h-5 text-red-400" />,
    role: "Lead AI & Web Developer",
    image: "/projects/bone-ai.png"
  },
  {
    title: "Final Year Project Management System",
    description: "A comprehensive web platform for the Computing Faculty to manage research projects. Allows students to select supervisors, submit documents, and track progress with integrated feedback and messaging.",
    tags: ["React", "Tailwind CSS", "MongoDB", "Node.js"],
    category: "Enterprise Software",
    icon: <Target className="w-5 h-5 text-primary" />,
    role: "Full Stack Developer",
    image: "/projects/fyp-system.png"
  },
  {
    title: "Sri Lanka Guide Packages Portal",
    description: "A professional travel booking system for multi-day tours (1-10 days) and airport transfers. Features a secure booking engine and a centralized admin panel for reservation management.",
    tags: ["React", "Tailwind CSS", "MongoDB", "Node.js"],
    category: "E-Commerce / Travel",
    icon: <Map className="w-5 h-5 text-green-400" />,
    role: "Full Stack Developer",
    image: "/projects/tour-booking.png"
  },
  {
    title: "EcoSkin: Cream E-Commerce",
    description: "A premium skincare marketplace featuring product catalogs, shopping cart functionality, and order processing. Includes a dedicated admin panel for tracking orders from acceptance to final delivery.",
    tags: ["React", "Tailwind CSS", "MongoDB", "Node.js"],
    category: "E-Commerce",
    icon: <ShoppingBag className="w-5 h-5 text-accent" />,
    role: "Lead Developer",
    image: "/projects/cream-shop.png"
  },
  {
    title: "Furniture Room Visualizer & Designer",
    description: "A 2D room visualization module for interior design. Features a grid-based editor with snap-to-grid, enabling placement, resizing, and rotation of furniture via drag-and-drop based on HCI principles.",
    tags: ["React 18", "TypeScript", "Three.js", "Tailwind"],
    category: "Visualization",
    icon: <Layout className="w-5 h-5 text-accent" />,
    role: "Frontend Developer (2D Visualization)",
    image: "/projects/furniture.png"
  },
  {
    title: "Online Delivery System",
    description: "A full-stack delivery platform with item browsing, shopping cart, secure payments, and live order tracking. Includes a robust admin panel for order management and inventory control (add/edit/delete).",
    tags: ["React", "Tailwind CSS", "MongoDB", "Node.js"],
    category: "Logistics",
    icon: <Layers className="w-5 h-5 text-primary" />,
    role: "Lead Developer",
    image: "/projects/delivery-system.png"
  },
  {
    title: "Skill Exchange & Job Vacancy App",
    description: "A mobile application designed to connect individuals for skill exchange and job opportunities. Users can post/search for skills and job listings.",
    tags: ["Flutter", "Dart", "Firebase"],
    category: "Mobile Application",
    icon: <Code className="w-5 h-5 text-accent" />,
    role: "Frontend Developer & UI Designer",
    image: "/projects/skill-app.png"
  },
  {
    title: "Sri Lanka Travel Guide Website",
    description: "A comprehensive district-wise travel platform providing categorized info on places, hotels, hospitals, and local foods with a user-friendly interface.",
    tags: ["HTML", "CSS", "JavaScript", "MySQL"],
    category: "Web Portal",
    icon: <Database className="w-5 h-5 text-primary" />,
    role: "Platform Developer",
    image: "/projects/travel-guide.png"
  },
  {
    title: "Bank Management System",
    description: "Java-based system supporting account management, transactions, and balance inquiries using OOP concepts and file handling for data persistence.",
    tags: ["Java", "OOP", "File Handling"],
    category: "Desktop System",
    icon: <Code className="w-5 h-5 text-primary" />,
    role: "Solo Developer",
    image: "/projects/bank-system.png"
  }
];

const variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { staggerChildren: 0.1 } },
  exit: { opacity: 0 }
};

const Projects = () => {
  return (
    <motion.main 
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="container mx-auto px-6 py-20"
    >
      <div className="mb-20">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-[1px] bg-primary" />
          <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase">Portfolio Showcase</span>
        </div>
        <h2 className="text-5xl font-black mb-6">Advanced <span className="text-gradient">Solutions</span></h2>
        <p className="text-white/40 max-w-2xl text-lg leading-relaxed">
          Explore my collection of expert-level projects spanning AI medical diagnostics, 
          enterprise management systems, and high-performance e-commerce platforms.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.05 }}
            className="group relative glass rounded-[40px] overflow-hidden border border-white/5 hover:border-primary/20 transition-all duration-500 flex flex-col h-full"
          >
            <div className="aspect-video overflow-hidden relative shrink-0">
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center backdrop-blur-sm">
                 <div className="flex gap-4">
                    <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"><ExternalLink className="w-4 h-4" /></button>
                    <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"><Github className="w-4 h-4" /></button>
                 </div>
              </div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
              />
              <div className="absolute top-4 left-4 z-20">
                <div className="px-3 py-1.5 rounded-full bg-[#050505]/80 backdrop-blur-md border border-white/10 text-[9px] font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                   {project.icon} {project.category}
                </div>
              </div>
            </div>
            
            <div className="p-8 flex flex-col flex-1">
              <span className="text-[9px] font-bold text-white/30 uppercase tracking-[0.2em] mb-2 block">{project.role}</span>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight">{project.title}</h3>
              <p className="text-white/40 mb-6 text-sm leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-500">{project.description}</p>
              
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[8px] font-black px-2.5 py-1.5 rounded-lg bg-white/5 text-white/50 border border-white/10 uppercase tracking-tighter">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.main>
  );
};

export default Projects;
