import { motion } from "framer-motion";
import { Command, Code2, MonitorPlay, Layers, Cpu, Sparkles } from "lucide-react";

const skills = [
  { name: "React System", icon: <Code2 className="w-8 h-8" />, color: "text-cyan-400" },
  { name: "Tailwind CSS", icon: <Layers className="w-8 h-8" />, color: "text-blue-400" },
  { name: "Three.js / R3F", icon: <Cpu className="w-8 h-8" />, color: "text-purple-400" },
  { name: "Framer Motion", icon: <Sparkles className="w-8 h-8" />, color: "text-pink-400" },
  { name: "UI/UX Design", icon: <MonitorPlay className="w-8 h-8" />, color: "text-emerald-400" },
  { name: "Terminal / CLI", icon: <Command className="w-8 h-8" />, color: "text-zinc-400" },
];

export default function Skills() {
  return (
    <section className="relative w-full py-20 px-4 flex flex-col items-center z-10" id="skills">
      <motion.div 
        className="max-w-6xl w-full"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center tracking-tight">
          Core <span className="neon-text-purple">Competencies</span>
        </h2>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-8 rounded-2xl flex flex-col items-center justify-center gap-4 group interactive cursor-none hover:border-zinc-500/50 hover:bg-zinc-800/80 transition-all duration-300"
            >
              <div className={`p-5 rounded-full bg-zinc-900 group-hover:bg-zinc-800 transition-colors ${skill.color} shadow-lg shadow-black/50 group-hover:shadow-[0_0_30px_currentColor]`}>
                {skill.icon}
              </div>
              <h3 className="font-semibold text-xl text-zinc-100 tracking-wide mt-2">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
