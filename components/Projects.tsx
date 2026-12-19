
"use client";
import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";

// Custom SVG Icon to replace the missing Lucide Github icon
const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

export default function Projects() {
  const projects = [
    {
      title: "SmartStationery QA Automation Framework",
      featured: true,
      desc: "End-to-end QA automation framework for Odoo ERP using Python, PyTest, and Playwright with Page Object Model (POM). Covers UI automation, Postman API testing, k6 performance testing, Jira defect management, and GitHub Actions CI/CD. Identified 3 high-severity bugs, including invoice tax miscalculation, inventory overselling, and API failures under load.",
      tech: [
        "Python",
        "PyTest",
        "Playwright",
        "POM",
        "Odoo ERP",
        "Postman",
        "API Testing",
        "k6",
        "Jira",
        "GitHub Actions",
        "CI/CD"
      ],
      github: "https://github.com/RenukaSiriwardhana/smartstationery-qa",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "SafeHarbor Insurance Portal — QA Project",
      featured: true,
      desc: "End-to-end QA testing for an insurance portal (Flask + SQLite + AI Assistant). Found 16 bugs (3 Critical security: auth bypass, IDOR). Built Playwright/Selenium/API/DB test suites, k6 load testing, AI hallucination testing, and GitHub Actions CI/CD.",
      tech: ["Python", "Playwright", "Selenium", "PyTest", "Postman", "SQLite", "k6", "GitHub Actions", "AI Testing"],
      github: "https://github.com/RenukaSiriwardhana/safeharbor-qa",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800"
    },
    
    {
      title: "Smart Recipe AI — Full Stack + QA",
      featured: true,
      desc: "AI-powered recipe generator (FastAPI + Gemini) with full QA test suite. Found and fixed a critical model selection bug on live deployment. API + AI tests (accuracy, language, prompt injection) with 100% pass after fix.",
      tech: ["FastAPI", "Google Gemini", "PyTest", "API Testing", "AI Testing", "Cloud Deployment", "Bug Lifecycle"],
      github: "https://github.com/RenukaSiriwardhana/SmartRecipeAI",
      live: "https://smartrecipeai.onrender.com",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Selenium Web Automation Project",
      featured: true,
      desc: "Cross-browser web automation using Selenium WebDriver with JavaScript (Node.js + Chrome) and Python (Firefox). Built scripts for form automation, web scraping, data-driven testing, and cross-browser login flows with error handling, logging, and screenshots.",
      tech: ["JavaScript", "Python", "Selenium WebDriver", "Node.js", "XPath", "CSS Selectors", "CSV", "Git"],
      github: "https://github.com/RenukaSiriwardhana/selenium-automation-project",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Nexus AI Assistant",
      featured: true,
      desc: "An intelligent document analysis platform powered by Hybrid Retrieval-Augmented Generation (Hybrid RAG). Upload PDFs, ask questions natively, and get AI-powered responses.",
      tech: ["Python", "Streamlit", "LangChain", "Gemini AI", "ChromaDB", "RAG"],
      github: "https://github.com/RenukaSiriwardhana/Nexus-AI-Assistant",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Smart Task Manager",
      featured: true,
      desc: "Full-stack intelligent task management application integrated with Google Gemini API to generate actionable task plans and prioritize work.",
      tech: ["Python", "Gemini API", "Full Stack", "AI Assistant", "Vercel"],
      github: "https://github.com/RenukaSiriwardhana/Smart-Task-Manager",
      live: "https://smart-task-manager-teal.vercel.app/",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Fabric Defect Detection",
      featured: false,
      desc: "Computer Vision project reproducing an IEEE research paper using YOLOv8 for automated industrial fabric defect detection.",
      tech: ["YOLOv8", "Python", "Computer Vision", "Deep Learning", "OpenCV"],
      github: "https://github.com/RenukaSiriwardhana/Fabric-Defect-Detection-YOLOv8",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Skin Cancer Detection ",
      featured: false,
      desc: "Deep Learning image classification project for automated skin cancer detection using medical images and CNNs.",
      tech: ["Python", "Deep Learning", "TensorFlow", "CNN"],
      github: "https://github.com/RenukaSiriwardhana/Skin-Cancer-Detection--DermaVision",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Python Billing System",
      featured: false,
      desc: "Desktop billing application built using Tkinter with PDF bill generation, customer management, and tax calculations.",
      tech: ["Python", "Tkinter", "FPDF", "GUI"],
      github: "https://github.com/RenukaSiriwardhana/Billing_System",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Recipe Collection App",
      featured: false,
      desc: "Android application featuring secure authentication, encrypted passwords, SQLite database, and personalized recipe management.",
      tech: ["Java", "Android", "SQLite", "XML"],
      github: "https://github.com/harindueksath/RecipeCollectionApp",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white flex items-center gap-4">
          <span className="w-12 h-[2px] bg-cyan-500"></span>
          Featured Projects
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card rounded-xl overflow-hidden group flex flex-col h-full"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              {project.featured && (
                <div className="absolute top-4 left-4 bg-cyan-500 text-[#050a14] text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" /> FEATURED
                </div>
              )}
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
              <p className="text-slate-400 text-sm mb-6 flex-grow">{project.desc}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs font-medium text-purple-300 bg-purple-500/10 px-2 py-1 rounded border border-purple-500/20">
                    {t}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-4 mt-auto">
                <a href={project.github} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white flex items-center gap-2 text-sm font-medium transition-colors">
                  <GithubIcon className="w-5 h-5" /> Code
                </a>
                
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 text-sm font-medium transition-colors ml-auto">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
