import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center glass m-4 rounded-2xl">
      <Link to="/" className="flex items-center gap-2 group relative">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform">
          RP
        </div>
        <div className="flex flex-col -gap-1">
          <span className="font-black text-lg leading-tight tracking-tighter">RANUMI</span>
          <span className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase leading-none px-0.5">PESAKYA</span>
        </div>
      </Link>

      <div className="hidden md:flex gap-8 items-center font-medium">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <Link to="/about" className="hover:text-primary transition-colors">About</Link>
        <Link to="/projects" className="hover:text-primary transition-colors">Projects</Link>
        <a href="/CV-Ranumi-Pesakya.pdf" download className="text-sm font-bold opacity-40 hover:opacity-100 hover:text-primary transition-all">Download CV</a>
        <Link to="/contact" className="hover:text-primary transition-colors px-4 py-2 rounded-full border border-white/10 hover:border-primary/50 bg-white/5 transition-all">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
