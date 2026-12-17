"use client";
import { motion } from "framer-motion";
import { Award, Trophy, Target } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Certifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Award className="text-cyan-400" /> Certifications
          </h3>
          <div className="space-y-6 relative border-l-2 border-white/10 ml-3 pl-6">
            {[
              { provider: "Meta", title: "Introduction to Android Mobile Application Development" },
              { provider: "Google", title: "Foundations of Project Management" },
              { provider: "Udemy", title: "Python For Beginners Course In-Depth" }
            ].map((cert, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(0,242,254,0.5)]"></div>
                <h4 className="text-white font-semibold">{cert.title}</h4>
                <p className="text-cyan-400 text-sm mt-1">{cert.provider}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Trophy className="text-purple-400" /> Achievements
          </h3>
          <div className="space-y-4">
            <div className="glass-card p-5 rounded-xl border-l-4 border-l-purple-500">
              <h4 className="text-white font-bold text-lg">IEEE Member</h4>
              <p className="text-slate-400 text-sm mt-1">Active contributor to tech communities.</p>
            </div>
            <div className="glass-card p-5 rounded-xl border-l-4 border-l-purple-500">
              <h4 className="text-white font-bold text-lg">IEEEXtreme 18.0</h4>
              <ul className="text-sm text-slate-300 mt-3 space-y-1">
                <li className="flex justify-between border-b border-white/5 pb-1"><span>Global Rank:</span> <strong className="text-cyan-400">1062</strong></li>
                <li className="flex justify-between border-b border-white/5 py-1"><span>Region Rank:</span> <strong className="text-cyan-400">605</strong></li>
                <li className="flex justify-between border-b border-white/5 py-1"><span>Sri Lanka Rank:</span> <strong className="text-cyan-400">99</strong></li>
                <li className="flex justify-between pt-1"><span>University Rank:</span> <strong className="text-cyan-400">3</strong></li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Interests */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Target className="text-blue-400" /> Career Interests
          </h3>
          <div className="glass-card p-6 rounded-xl">
            <div className="flex flex-wrap gap-3">
              {[
                "QA Automation",
                "Playwright",
                "Selenium WebDriver",
                "SDLC & STLC",
                "API Testing",
                "Python Development",
                "CI/CD Pipelines",
                "Performance Testing",
                "Software Engineering",
                "Manual Testing",
                "Test Case Design",
                "Bug Tracking & Reporting", 
                "Functional Testing"
              ].map((interest, idx) => (
                <span key={idx} className="px-4 py-2 bg-white/5 rounded-lg text-sm text-slate-300 border border-white/10 hover:border-blue-400 hover:text-blue-400 transition-colors cursor-default">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}