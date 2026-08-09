"use client";
import { motion } from "framer-motion";
import { Terminal, Bot, Settings, Layers, Layout } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Artificial Intelligence",
      icon: <Bot className="w-6 h-6 text-purple-400" />,
      skills: ["Machine Learning", "Deep Learning", "Computer Vision", "Generative AI", "LLMs", "RAG", "Prompt Engineering", "YOLOv8", "TensorFlow", "PyTorch"]
    },
    {
      title: "Web Design & Development",
      icon: <Layout className="w-6 h-6 text-pink-400" />,
      skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "UI/UX Design", "Responsive Web Design"]
    },
    {
      title: "Programming Languages",
      icon: <Terminal className="w-6 h-6 text-cyan-400" />,
      skills: ["Python", "Java", "SQL", "JavaScript", "HTML", "CSS"]
    },
    {
      title: "Frameworks & Libraries",
      icon: <Layers className="w-6 h-6 text-blue-400" />,
      skills: ["Streamlit", "LangChain", "Tkinter", "Android", "ChromaDB", "PDFPlumber", "Gemini API"]
    },
    {
      title: "Software Development",
      icon: <Settings className="w-6 h-6 text-emerald-400" />,
      skills: ["Backend Development", "REST APIs", "CRUD Applications", "OOP", "Git", "GitHub", "Version Control"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white flex items-center gap-4 text-center justify-center">
          <span className="w-12 h-[2px] bg-cyan-500 hidden md:block"></span>
          Technical Expertise
          <span className="w-12 h-[2px] bg-cyan-500 hidden md:block"></span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-colors"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                {cat.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{cat.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill, sIdx) => (
                <span key={sIdx} className="px-3 py-1.5 bg-[#0a192f] border border-cyan-500/20 text-cyan-300 text-sm rounded-md shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}