'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaEnvelope, FaLinkedin, FaGithub, FaArrowRight,
  FaGraduationCap, FaCertificate, FaAward, FaCode,
  FaBrain
} from 'react-icons/fa';
import { Navbar } from '@/components/Navbar';
import { SkillBadge } from '@/components/SkillBadge';
import { ProjectCard } from '@/components/ProjectCard';
import { ContactForm } from '@/components/ContactForm';
import { InteractiveAvatar } from '@/components/InteractiveAvatar';
import { SKILLS, PROJECTS, ACHIEVEMENTS } from '@/data/mockData';

export default function Home() {
  const [projectFilter, setProjectFilter] = useState<'all' | 'ai-ml' | 'data' | 'fullstack'>('all');

  const filteredProjects = PROJECTS.filter((proj) => {
    if (projectFilter === 'all') return true;
    if (projectFilter === 'ai-ml') return proj.category === 'ml' || proj.category === 'dl' || proj.category === 'mini-ai';
    if (projectFilter === 'data') return proj.category === 'data';
    if (projectFilter === 'fullstack') return proj.category === 'fullstack';
    return true;
  });

  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 space-y-28 relative">
        
        {/* HERO SECTION */}
        <section id="hero" className="min-h-[85vh] flex flex-col md:flex-row items-center justify-between gap-12 pt-8 md:pt-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-6 text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-accent-cyan animate-ping" />
              Available for Internships
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
              Hi, I'm <span className="text-gradient-cyan-violet">YASHASWI PM</span>
            </h1>

            <h2 className="text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-300">
              AI & ML Student | Aspiring Machine Learning Engineer | Full Stack Enthusiast
            </h2>

            <p className="text-slate-650 dark:text-slate-350 text-sm sm:text-base max-w-xl leading-relaxed">
              I am an undergraduate pursuing specialization in Artificial Intelligence and Machine Learning. 
              I am passionate about translating complex datasets into actionable algorithms, building predictive systems, 
              and crafting modern full-stack web architectures. Equipped with a growth mindset, I actively seek 
              hands-on roles to deploy models and build robust software.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-2">
              <button
                onClick={() => handleScrollTo('#projects')}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-violet hover:from-accent-cyan/95 hover:to-accent-violet/95 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                View Projects <FaArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 flex justify-center items-center"
          >
            <InteractiveAvatar />
          </motion.div>
        </section>

        {/* ABOUT ME SECTION */}
        <motion.section 
          id="about" 
          className="scroll-mt-24 space-y-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              About Me
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mx-auto rounded-full" />
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed pt-2">
              Building intelligent, robust solutions and continuously expanding boundaries in the AIML domain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pt-4">
            <div className="glass-effect p-8 rounded-3xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan shadow-sm mb-4">
                  <FaGraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  Academic Background
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  Currently pursuing a Bachelor of Engineering in <strong>Artificial Intelligence & Machine Learning</strong>, 
                  I am passionate about exploring the intersection of data, algorithms, and intelligent systems. My academic 
                  experience, combined with hands-on project development, has enabled me to build a solid foundation in 
                  machine learning, deep learning, and data analysis while preparing for industry-oriented challenges.
                </p>
              </div>
            </div>

            <div className="glass-effect p-8 rounded-3xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-accent-violet/10 flex items-center justify-center text-accent-violet shadow-sm mb-4">
                  <FaBrain className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  Aspirations & Mindset
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  I am driven by the vision of transforming data and intelligent algorithms into practical solutions that 
                  address real-world challenges. My goal is to continuously expand my expertise in AI, machine learning, 
                  and software development while building scalable and impactful applications. I am eager to begin my 
                  professional journey through <strong>internship and entry-level opportunities in 2026/2027</strong>, 
                  where I can learn, collaborate, and contribute to innovative projects.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* SKILLS SECTION */}
        <motion.section 
          id="skills" 
          className="scroll-mt-24 space-y-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              Technical Skillset
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mx-auto rounded-full" />
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed pt-2">
              My tools and languages mapped by domains. Highlighted by solid theory and regular coding.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {/* Category: Programming */}
            <div className="glass-effect p-6 rounded-2xl space-y-4">
              <h3 className="text-md font-display font-bold text-slate-900 dark:text-white border-b border-slate-200/20 dark:border-slate-800/20 pb-2 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.filter(s => s.category === 'programming').map(s => (
                  <SkillBadge key={s.name} name={s.name} icon={s.icon} category={s.category} />
                ))}
              </div>
            </div>

            {/* Category: AI & ML */}
            <div className="glass-effect p-6 rounded-2xl space-y-4">
              <h3 className="text-md font-display font-bold text-slate-900 dark:text-white border-b border-slate-200/20 dark:border-slate-800/20 pb-2 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                AI & Machine Learning
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.filter(s => s.category === 'ai-ml').map(s => (
                  <SkillBadge key={s.name} name={s.name} icon={s.icon} category={s.category} />
                ))}
              </div>
            </div>


            {/* Category: Web Dev */}
            <div className="glass-effect p-6 rounded-2xl space-y-4">
              <h3 className="text-md font-display font-bold text-slate-900 dark:text-white border-b border-slate-200/20 dark:border-slate-800/20 pb-2 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                Web Development
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.filter(s => s.category === 'web-dev').map(s => (
                  <SkillBadge key={s.name} name={s.name} icon={s.icon} category={s.category} />
                ))}
              </div>
            </div>

            {/* Category: Databases */}
            <div className="glass-effect p-6 rounded-2xl space-y-4">
              <h3 className="text-md font-display font-bold text-slate-900 dark:text-white border-b border-slate-200/20 dark:border-slate-800/20 pb-2 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                Databases
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.filter(s => s.category === 'database').map(s => (
                  <SkillBadge key={s.name} name={s.name} icon={s.icon} category={s.category} />
                ))}
              </div>
            </div>

            {/* Category: Tools */}
            <div className="glass-effect p-6 rounded-2xl space-y-4">
              <h3 className="text-md font-display font-bold text-slate-900 dark:text-white border-b border-slate-200/20 dark:border-slate-800/20 pb-2 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Tools & Platforms
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.filter(s => s.category === 'tools').map(s => (
                  <SkillBadge key={s.name} name={s.name} icon={s.icon} category={s.category} />
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* PROJECTS SECTION */}
        <motion.section 
          id="projects" 
          className="scroll-mt-24 space-y-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              Projects Case Studies
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mx-auto rounded-full" />
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed pt-2">
              Every project details the problem solved, features implemented, and my growth outcomes.
            </p>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'ai-ml', label: 'AI & ML' },
              { id: 'data', label: 'Data Science / Analysis' },
              { id: 'fullstack', label: 'Full Stack' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setProjectFilter(btn.id as any)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all cursor-pointer ${
                  projectFilter === btn.id
                    ? 'bg-gradient-to-r from-accent-cyan to-accent-violet text-white border-transparent shadow'
                    : 'glass-effect text-slate-600 dark:text-slate-300 border-slate-200/20 dark:border-slate-800/20 hover:text-accent-cyan dark:hover:text-accent-cyan'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Projects Card Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4"
          >
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </motion.section>


        {/* EDUCATION & CERTIFICATIONS */}
        <motion.section 
          id="education" 
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          
          {/* Education Sub-section */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
                <FaGraduationCap className="text-accent-cyan w-6 h-6" /> Education
              </h2>
              <div className="h-[2px] w-16 bg-accent-cyan rounded-full" />
            </div>

            <div className="glass-effect p-6 rounded-3xl space-y-4">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    B.E. in Artificial Intelligence and Machine Learning
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold">
                    Global Academy of Technology
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan">
                  CGPA: 8.31 / 10
                </span>
              </div>
              
              <div className="text-sm space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/10 dark:border-slate-800/10 pt-4">
                <p><strong>Expected Graduation:</strong> June 2027</p>
              </div>
            </div>

            <div className="glass-effect p-6 rounded-3xl space-y-4">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    Pre-University Course (PCMB)
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold">
                    PACE UM PU College
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan">
                  Percentage: 91.3%
                </span>
              </div>
            </div>

            <div className="glass-effect p-6 rounded-3xl space-y-4">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    SSLC
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold">
                    Poornapragna Education Centre
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan">
                  Percentage: 88.89%
                </span>
              </div>
            </div>
          </div>

          {/* Certifications Sub-section */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
                <FaCertificate className="text-accent-violet w-6 h-6" /> Certifications
              </h2>
              <div className="h-[2px] w-16 bg-accent-violet rounded-full" />
            </div>

            <div className="space-y-4">
              {[
                { name: 'Artificial Intelligence & Python Certifications', issuer: 'Infosys Springboard', grade: 'Verified', date: 'Completed' },
                { name: 'AI in Blockchain Certification', issuer: 'NPTEL', grade: 'Certified', date: 'Completed' },
                { name: 'Java Programming Certification', issuer: 'Mevi Technologies', grade: 'Certified', date: 'Completed' },
                { name: 'Advanced Nanomaterial Certification', issuer: 'Udemy', grade: 'Completed', date: 'Completed' },
              ].map((cert, index) => (
                <div key={index} className="glass-effect p-4.5 rounded-2xl flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Issued by **{cert.issuer}** &bull; {cert.date}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 border border-slate-200/20 dark:border-slate-800/20 shrink-0">
                    {cert.grade}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* ACHIEVEMENTS SECTION */}
        <motion.section 
          id="achievements" 
          className="scroll-mt-24 space-y-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              Key Achievements
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mx-auto rounded-full" />
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed pt-2">
              Recognized moments in competitions, technical workshops, and campus leadership.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {ACHIEVEMENTS.map((ach) => (
              <div key={ach.id} className="glass-effect p-6 rounded-2xl flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-accent-violet/10 text-accent-violet">
                      {ach.type}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {ach.date}
                    </span>
                  </div>
                  <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white leading-snug">
                    {ach.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                    {ach.description}
                  </p>
                </div>
                
                <div className="flex items-center gap-1.5 text-accent-cyan text-xs font-semibold border-t border-slate-200/10 dark:border-slate-800/10 pt-3">
                  <FaAward className="w-3.5 h-3.5" /> Accomplished
                </div>
              </div>
            ))}
          </div>
        </motion.section>


        {/* CONTACT SECTION */}
        <motion.section 
          id="contact" 
          className="scroll-mt-24 space-y-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              Get In Touch
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mx-auto rounded-full" />
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed pt-2">
              Let's connect! I am actively looking for internship engagements or engineering collaborations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-4">
            
            {/* Social credentials details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                  Let's talk about AI & ML
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  Have an open internship position, a research query, or a software system to build? 
                  Feel free to send a message, connect on social media, or email me directly.
                </p>
              </div>

              <div className="space-y-4">
                {/* Email address */}
                <a
                  href="mailto:pmyashaswi@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-2xl glass-effect hover:border-accent-cyan/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan group-hover:scale-105 transition-transform">
                    <FaEnvelope className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Email Me</h4>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">pmyashaswi@gmail.com</p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/yashaswi-pm-29a759365/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl glass-effect hover:border-accent-cyan/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 group-hover:scale-105 transition-transform">
                    <FaLinkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Connect on LinkedIn</h4>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">linkedin.com/in/yashaswi-pm-29a759365</p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/pmyashaswi-hub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl glass-effect hover:border-accent-cyan/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-900/10 dark:bg-white/10 flex items-center justify-center text-slate-800 dark:text-white group-hover:scale-105 transition-transform">
                    <FaGithub className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Follow GitHub</h4>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">github.com/pmyashaswi-hub</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Form submission */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

          </div>
        </motion.section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200/10 dark:border-slate-800/10 py-8 bg-bg-light dark:bg-bg-dark z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 font-medium">
          <p>&copy; {new Date().getFullYear()} Yashaswi PM Portfolio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#about" onClick={(e) => { e.preventDefault(); handleScrollTo('#about'); }} className="hover:text-accent-cyan transition-colors">About</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); handleScrollTo('#projects'); }} className="hover:text-accent-cyan transition-colors">Projects</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); handleScrollTo('#skills'); }} className="hover:text-accent-cyan transition-colors">Skills</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); handleScrollTo('#contact'); }} className="hover:text-accent-cyan transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}
