import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

// Predefined project data
const projects = [
  {
    id: 1,
    title: "Quantum Nexus",
    description: "A futuristic data visualization dashboard with immersive 3D charting.",
    tech: ["React", "Three.js", "Tailwind"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Aura UI Library",
    description: "A component library focused on glassmorphism and modern web aesthetics.",
    tech: ["Framer Motion", "React", "CSS"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Nebula E-commerce",
    description: "Next-generation shopping experience with AR product previews.",
    tech: ["Next.js", "WebGL", "Stripe"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
  }
];

function ProjectCard({ project }: { project: any }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // x and y are between -0.5 and 0.5
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="relative rounded-3xl glass-card overflow-visible interactive group cursor-none w-full"
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div 
        className="w-full h-56 md:h-72 bg-zinc-900 overflow-hidden relative rounded-t-3xl border-b border-white/5"
        style={{ transform: "translateZ(40px)" }}
      >
        <div className="absolute inset-0 bg-cyan-500/20 group-hover:bg-cyan-500/0 transition-colors z-10 duration-500 mix-blend-overlay" />
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
        />
      </div>
      
      <div className="p-8 pb-10" style={{ transform: "translateZ(60px)", transformStyle: "preserve-3d" }}>
        <h3 className="text-3xl font-bold mb-4 tracking-tight drop-shadow-md text-white">{project.title}</h3>
        <p className="text-zinc-400 mb-8 text-lg leading-relaxed">{project.description}</p>
        
        <div className="flex flex-wrap gap-3 mb-8 pointer-events-none">
          {project.tech.map((t: string) => (
            <span key={t} className="px-4 py-1 flex items-center justify-center text-xs font-bold rounded-full bg-zinc-800 text-cyan-400 border border-zinc-700/50 shadow-inner shadow-black/50">
              {t}
            </span>
          ))}
        </div>
        
        <div className="flex gap-6 w-full mt-auto" style={{ transform: "translateZ(20px)" }}>
          <button className="flex items-center gap-2 text-sm font-bold bg-white text-zinc-900 px-6 py-3 rounded-xl hover:bg-cyan-400 hover:text-zinc-950 transition-colors interactive shadow-lg">
            <ExternalLink size={18} /> Live Demo
          </button>
          <button className="flex items-center gap-2 text-sm font-bold px-6 py-3 rounded-xl hover:bg-zinc-800 transition-colors interactive glass border border-zinc-700">
            <Github size={18} /> Source Code
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section className="relative w-full py-24 px-4 flex flex-col items-center z-10 overflow-visible" id="projects">
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl md:text-6xl font-bold mb-20 text-center tracking-tight">
          Featured <span className="neon-text-cyan">Projects</span>
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12" style={{ perspective: "1500px" }}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
