"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Bug, Code2, Brain } from "lucide-react";

export default function About() {
  const highlights = [
    { 
      icon: <ShieldCheck className="text-cyan-400"/>, 
      title: "Quality Assurance", 
      desc: "End-to-end testing — UI, API, DB, performance, security, and AI/LLM testing." 
    },
    { 
      icon: <Bug className="text-purple-400"/>, 
      title: "Bug Hunting", 
      desc: "I can identify and report software defects by applying structured testing methods and clear documentation." 
    },
    { 
      icon: <Code2 className="text-blue-400"/>, 
      title: "Test Automation", 
      desc: "Playwright, Selenium, PyTest, Postman, k6, and GitHub Actions CI/CD pipelines." 
    },
    { 
      icon: <Brain className="text-emerald-400"/>, 
      title: "AI & ML Testing", 
      desc: "LLM evaluation, hallucination detection, prompt injection, and human-in-the-loop testing." 
    }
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
            I am an undergraduate specializing in <strong className="text-white">Information & Communication Technology</strong> with a strong passion for <strong className="text-cyan-400">Quality Assurance, Test Automation, and AI Testing</strong>.
          </p>
          <p>
            I enjoy finding bugs before users do — building automation frameworks with <strong className="text-cyan-400">Playwright, Selenium, PyTest, and Postman</strong>, testing REST APIs and databases, running performance tests with k6, and evaluating AI/LLM responses for hallucinations and prompt injection.
          </p>
          <p>
            My goal is to become a <strong className="text-white">QA Engineer / SDET</strong> while combining my AI/ML knowledge to test modern intelligent systems — including LLM-based assistants, RAG pipelines, and Generative AI applications.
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