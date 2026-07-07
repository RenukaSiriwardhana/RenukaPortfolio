"use client";
import { motion } from "framer-motion";
import { Code2, Brain, Cpu, Rocket } from "lucide-react";

export default function About() {
  const highlights = [
    { icon: <Brain className="text-purple-400"/>, title: "AI & Machine Learning", desc: "Passionate about Deep Learning, LLMs, and Neural Networks." },
    { icon: <Code2 className="text-cyan-400"/>, title: "Software Engineering", desc: "Building scalable backend systems and intelligent automation." },
    { icon: <Cpu className="text-blue-400"/>, title: "Computer Vision", desc: "Developing models for object detection and image classification." },
    { icon: <Rocket className="text-emerald-400"/>, title: "Generative AI", desc: "Creating RAG pipelines and intelligent agent solutions." }
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white flex items-center gap-4">
          <span className="w-12 h-[2px] bg-cyan-500"></span>
          About Me
        </h2>
      </motion.div>
      
      <div className="grid md:grid-cols-2 gap-12">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6 text-slate-300 leading-relaxed text-lg">
          <p>
            I am an undergraduate specializing in <strong className="text-white">Information & Communication Technology</strong> with a strong passion for Artificial Intelligence, Python development, Computer Vision, and Software Engineering.
          </p>
          <p>
            I enjoy transforming complex AI concepts into practical real-world applications by building intelligent software solutions using <strong className="text-cyan-400">Large Language Models, Retrieval-Augmented Generation (RAG), Deep Learning</strong>, and modern software engineering practices.
          </p>
          <p>
            My goal is to become an Applied AI Engineer while continuously expanding my expertise in Generative AI, Machine Learning, Backend Development, and intelligent automation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 rounded-xl"
            >
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                {item.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
