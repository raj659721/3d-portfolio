import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative w-full py-32 px-4 flex justify-center z-10" id="about">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass-card rounded-3xl p-8 md:p-14 relative overflow-hidden group"
        >
          {/* Decorative glows */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none transition-opacity duration-1000 group-hover:opacity-100 opacity-60" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none transition-opacity duration-1000 group-hover:opacity-100 opacity-60" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
              Building <br className="hidden md:block"/>
              <span className="neon-text-cyan">Digital Experiences</span>
            </h2>
            
            <div className="space-y-6 text-zinc-300 text-lg md:text-2xl leading-relaxed font-light">
              <p>
                I specialize in crafting immersive, highly interactive, and visually stunning web applications. Bridging the gap between flat interfaces and immersive 3D realms.
              </p>
              <p>
                With a deep focus on performance, aesthetic resonance, and futuristic design principles, I build interfaces that don't just work—<span className="text-white font-medium">they leave a lasting impression</span>.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
