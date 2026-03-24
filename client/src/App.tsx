import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import { motion, useScroll, useTransform } from "framer-motion";

function App() {
  const { scrollYProgress } = useScroll();
  
  // Parallax background layers
  const backgroundY1 = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const backgroundY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-cyan-500/30 selection:text-white">
      <CustomCursor />
      
      {/* Global Background Particles/Glows */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <motion.div 
          className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/10 rounded-full blur-[120px]"
          style={{ y: backgroundY1 }}
        />
        <motion.div 
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]"
          style={{ y: backgroundY2 }}
        />
        <motion.div 
          className="absolute top-[40%] left-[30%] w-[30%] h-[30%] bg-purple-600/10 rounded-full blur-[100px]"
          style={{ y: backgroundY1 }}
        />
      </div>

      <nav className="fixed top-0 w-full z-40 p-6 flex justify-between items-center mix-blend-difference">
        <div className="text-xl font-black tracking-tighter text-white uppercase italic">
          RA<span className="text-cyan-400">J</span>.
        </div>
        <div className="hidden md:flex gap-8 text-sm font-bold text-zinc-400">
          <a href="#home" className="hover:text-white transition-colors interactive">Home</a>
          <a href="#about" className="hover:text-white transition-colors interactive">About</a>
          <a href="#skills" className="hover:text-white transition-colors interactive">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors interactive">Projects</a>
        </div>
      </nav>

      <main className="relative z-0 flex flex-col items-center">
        <Hero />
        
        {/* Adds spacing between sections visually */}
        <div className="w-full max-w-7xl mx-auto flex flex-col gap-32 pb-32">
          <About />
          <Skills />
          <Projects />
        </div>
        
        {/* Footer */}
        <footer className="w-full py-10 text-center text-zinc-500 glass relative z-10 border-t border-white/5 border-l-0 border-r-0 border-b-0">
          <p className="font-semibold tracking-wide">
            © {new Date().getFullYear()} <span className="text-zinc-300">Raj Suryavanshi</span>. Design inspired by Antigravity.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
