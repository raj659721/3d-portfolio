import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import { motion } from "framer-motion";

function AbstractShape() {
  const meshRef = useRef<any>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
      <Sphere ref={meshRef} args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color="#22d3ee"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          emissive="#22d3ee"
          emissiveIntensity={0.3}
          wireframe={true}
        />
      </Sphere>
    </Float>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden" id="home">
      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
          <AbstractShape />
        </Canvas>
      </div>
      
      {/* Foreground Content */}
      <div className="relative z-10 text-center max-w-4xl px-4 pointer-events-none mt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 inline-block"
        >
          <span className="px-5 py-2 rounded-full glass text-sm font-mono text-cyan-400 border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
            Portfolio v2.0 Online
          </span>
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-8xl font-black mb-6 tracking-tight drop-shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Hi, I'm <br className="md:hidden" /><span className="neon-text-cyan">Raj Suryavanshi</span>
        </motion.h1>
        
        <motion.h2 
          className="text-xl md:text-3xl text-zinc-400 mb-12 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Frontend Developer <span className="text-cyan-500 mx-2">|</span> 3D UI Designer
        </motion.h2>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 justify-center items-center pointer-events-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a href="#projects" className="px-8 py-4 rounded-full bg-cyan-500 text-zinc-950 font-bold hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] interactive tracking-wide">
            View Projects
          </a>
          <a href="#about" className="px-8 py-4 rounded-full border border-zinc-700 hover:border-cyan-500/50 hover:bg-zinc-800/50 transition-colors glass interactive font-medium tracking-wide shadow-lg">
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-2 opactiy-50 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-[0.3em] font-mono text-zinc-500">Scroll</span>
        <motion.div 
          className="w-[2px] h-12 bg-gradient-to-b from-cyan-500 to-transparent"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
