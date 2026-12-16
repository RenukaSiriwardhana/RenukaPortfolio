"use client";
import { motion } from "framer-motion";
import { Terminal, Bot, Settings, ShieldCheck } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "QA & Test Automation",
      icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
      skills: ["Playwright", "Selenium", "PyTest", "Postman", "k6", "API Testing", "UI Testing", "Manual Testing", "Bug Reporting"]
    },
    {
      title: "AI & LLM Testing",
      icon: <Bot className="w-6 h-6 text-purple-400" />,
      skills: ["LLM Evaluation", "Hallucination Testing", "Prompt Injection", "AI Governance", "Human-in-the-Loop", "RAG Testing", "Accuracy Testing", "Consistency Testing"]
    },
    {
      title: "Programming",
      icon: <Terminal className="w-6 h-6 text-blue-400" />,
      skills: ["Python", "JavaScript", "SQL", "Java"]
    },
    {
      title: "DevOps & CI/CD",
      icon: <Settings className="w-6 h-6 text-emerald-400" />,
      skills: ["GitHub Actions", "Git", "CI/CD Pipelines", "Jira", "Agile/Scrum"]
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

      <div className="grid md:grid-cols-2 gap-6">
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