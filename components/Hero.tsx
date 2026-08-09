"use client";
import { motion } from "framer-motion";
import { Download, ArrowRight, Terminal, BrainCircuit } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-6 md:px-12 relative overflow-hidden">
      {/* Floating Blobs for background */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 w-fit">
            <Terminal className="w-4 h-4 text-cyan-400" />
          </div>
          
          <h3 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            I'm <br />
            <span className="text-gradient">Renuka Siriwardhana</span>
          </h3>
          
          <div className="text-xl md:text-2xl text-slate-400 font-light h-16">
            <TypeAnimation
              sequence={[
                'Aspiring Applied AI Engineer', 2000,
                'Aspiring Quality Assurance Engineer', 2000,
                'Aspiring Python Developer', 2000,
                'Aspiring Data Analyst', 2000,
                'Aspiring Full Stack Developer', 2000,
                'Aspiring UI/UX Designer', 2000,
                'Aspiring Software Engineer', 2000,
                'Aspiring AI Application Developer', 2000,
                'Aspiring Computer Vision Enthusiast', 2000,
                'Aspiring Generative AI Enthusiast', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>
          
          <p className="text-slate-400 max-w-lg leading-relaxed">
            Bridging the gap between AI and human interaction by designing and developing intelligent, full-stack software solutions and data-driven applications 
  that transform complex concepts into seamless, real-world experiences.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-4">
            <a href="#projects" className="px-6 py-3 rounded-lg bg-cyan-500 text-[#050a14] font-semibold flex items-center gap-2 hover:bg-cyan-400 transition-colors">
              View Projects <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/resume.pdf" target="_blank" className="px-6 py-3 rounded-lg glass font-medium text-white flex items-center gap-2 hover:bg-white/10 transition-colors">
              <Download className="w-4 h-4" /> Download Resume
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 bg-gradient-to-tr from-cyan-500 via-purple-500 to-blue-500">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#050a14]">
              {/* Replace profile.jpg in public folder with your actual image */}
              <img src="/profile.png" alt="Renuka Siriwardhana" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800'; }} />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 glass p-3 rounded-xl animate-bounce">
              <BrainCircuit className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
