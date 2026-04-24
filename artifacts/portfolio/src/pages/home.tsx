import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ExternalLink, ChevronRight, Shield, Code, Monitor, Terminal, Database, Server, Cpu, Download, BookOpen, Zap } from "lucide-react";

export default function Home() {
  // Ensure dark mode is enforced
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-white">
      <div className="scanlines"></div>
      
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-primary font-display font-bold text-xl tracking-wider">Saicharan Suddala</div>
          <div className="hidden md:flex gap-6 text-sm uppercase tracking-widest text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="pt-16 max-w-6xl mx-auto px-6 pb-24">
        
        {/* Hero Section */}
        <section id="hero" className="min-h-[90vh] flex flex-col justify-center relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 relative z-10"
          >

            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/30 text-primary text-xs font-mono uppercase tracking-widest">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse inline-block"></span>
                Open to Internships &amp; Full-Time Roles
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/20 text-white/60 text-xs font-mono uppercase tracking-widest">
                Remote &amp; Relocation OK
              </span>
            </div>

            <h1 className="text-5xl md:text-8xl font-black font-display tracking-tight text-white uppercase glitch-text" data-text="Saicharan Suddala">
              Saicharan Suddala
            </h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground uppercase tracking-widest font-mono">
              <span className="text-primary">Full Stack Developer</span> | Game Developer (AR/VR) | Cybersecurity Enthusiast
            </h2>
            <p className="text-base md:text-lg text-white/65 max-w-2xl font-mono leading-relaxed">
              Building production-grade, scalable software with full-stack expertise across web, AI/ML, and AR/VR engineering. Harvard CS50x certified. Interned with Electronic Arts and British Airways.
            </p>

            {/* Achievement Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              {[
                { value: "3", label: "Production Apps Shipped" },
                { value: "2", label: "Fortune 500 Internships" },
                { value: "5+", label: "Programming Languages" },
                { value: "Harvard", label: "CS50x Certified" },
              ].map((stat) => (
                <div key={stat.label} className="border border-white/10 bg-white/[0.03] p-4 text-center">
                  <div className="text-2xl md:text-3xl font-black text-primary font-display">{stat.value}</div>
                  <div className="text-xs text-white/40 font-mono uppercase tracking-wide mt-1 leading-snug">{stat.label}</div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="https://github.com/saicharansuddala" target="_blank" rel="noreferrer" className="cyber-button flex items-center gap-2">
                <Github size={18} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/SaicharanSuddala" target="_blank" rel="noreferrer" className="cyber-button flex items-center gap-2">
                <Linkedin size={18} /> LinkedIn
              </a>
              <a href="mailto:saicharansuddala2007@gmail.com" className="cyber-button flex items-center gap-2">
                <Mail size={18} /> Email
              </a>
              <a href="#contact" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-mono font-bold uppercase tracking-widest text-sm hover:bg-primary/80 transition-colors">
                <ChevronRight size={16} /> Hire Me
              </a>
              <a href="/Saicharan_Suddala_Resume.pdf" download="Saicharan_Suddala_Resume.pdf" className="flex items-center gap-2 px-5 py-2.5 border border-white/20 text-white/70 font-mono font-bold uppercase tracking-widest text-sm hover:border-primary hover:text-primary transition-colors">
                <Download size={16} /> Resume
              </a>
            </div>
          </motion.div>
          
          <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 hidden lg:block">
            <Shield size={600} />
          </div>
        </section>

        <div className="section-divider"></div>

        {/* About Section */}
        <section id="about" className="py-16">
          <SectionHeader title="About Me" sub="// 01. Introduction" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2 cyber-card p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/8 blur-[60px] rounded-full pointer-events-none"></div>
              <p className="text-white/80 leading-relaxed font-mono text-sm md:text-base relative z-10">
                I'm an 18-year-old BTech CSE (AR/VR) student at Malla Reddy University who doesn't wait to graduate before shipping real software. I've built and deployed three full-stack production applications — a machine learning spam detector, a real-time music streaming platform, and a live price tracking engine — each solving a real problem with scalable architecture.
              </p>
              <p className="text-white/60 leading-relaxed font-mono text-sm mt-4 relative z-10">
                I earned Harvard's CS50x certification in 2025 and completed virtual engineering internships with Electronic Arts (C++ game systems) and British Airways (airline engineering systems). I learn fast, ship often, and currently expanding into Cybersecurity and AI/ML. I'm looking for environments where I can solve hard problems and grow alongside world-class engineers.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="cyber-card p-8 flex flex-col gap-5"
            >
              {[
                { label: "Degree", value: "BTech CSE (AR/VR)" },
                { label: "University", value: "Malla Reddy University" },
                { label: "Graduation", value: "2028 (Expected)" },
                { label: "Location", value: "Hyderabad, India" },
                { label: "Availability", value: "Open to Remote & Relocation" },
                { label: "Languages", value: "Telugu (Native) · Hindi · English (Professional)" },
              ].map(({ label, value }) => (
                <div key={label} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                  <p className="text-xs text-primary font-mono uppercase tracking-widest mb-0.5">{label}</p>
                  <p className="text-white/80 font-mono text-sm">{value}</p>
                </div>
              ))}
              <div className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <p className="text-xs text-primary font-mono uppercase tracking-widest mb-0.5">LeetCode</p>
                <a href="https://leetcode.com/saicharansuddala" target="_blank" rel="noreferrer" className="text-white/80 font-mono text-sm hover:text-primary transition-colors flex items-center gap-1">
                  leetcode.com/saicharansuddala <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider"></div>

        {/* Skills Section */}
        <section id="skills" className="py-16">
          <SectionHeader title="Skills" sub="// 02. Core Protocols" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkillCategory title="Full Stack" icon={<Server className="text-primary" />} skills={["MERN Stack", "Next.js", "JavaScript", "TypeScript", "RESTful APIs"]} />
            <SkillCategory title="Web Dev" icon={<Monitor className="text-primary" />} skills={["HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "Responsive Design", "Socket.io"]} />
            <SkillCategory title="Languages" icon={<Code className="text-primary" />} skills={["JavaScript", "TypeScript", "Python", "C", "C++", "Java"]} />
            <SkillCategory title="AI / ML" icon={<Cpu className="text-primary" />} skills={["Flask ML APIs", "Scikit-learn", "Computer Vision", "NLP (Basic)", "TensorFlow (Learning)"]} />
            <SkillCategory title="Databases" icon={<Database className="text-primary" />} skills={["MongoDB", "MySQL"]} />
            <SkillCategory title="Cybersecurity" icon={<Shield className="text-primary" />} skills={["Network Security", "Linux", "TryHackMe", "Ethical Hacking (Learning)"]} />
            <SkillCategory title="Tools" icon={<Terminal className="text-primary" />} skills={["Git", "GitHub", "VS Code", "Postman", "npm", "Vercel", "Web Scraping"]} />
            <SkillCategory title="Game Dev (AR/VR)" icon={<ExternalLink className="text-primary" />} skills={["Unity", "Unreal Engine", "Vuforia", "Sketchfab", "Blender", "Virtual Reality", "Augmented Reality"]} />
          </div>
        </section>

        <div className="section-divider"></div>

        {/* Projects Section */}
        <section id="projects" className="py-16">
          <SectionHeader title="Projects" sub="// 03. Featured Work" />
          <div className="space-y-12">
            <ProjectCard 
              title="Spam Detector"
              tech="React, Next.js, Python, Flask, Machine Learning, Scikit-learn"
              description="A full-stack AI-powered spam detection application. Users input text and receive instant, real-time classification results from an ML model served via a RESTful Flask API — with the frontend and backend deployed as fully independent services."
              highlights={[
                "Trained and deployed a Scikit-learn classification model achieving high-accuracy spam detection",
                "Architected a decoupled frontend/backend system with CORS-configured Flask RESTful API",
                "Built a responsive Next.js UI with instant feedback loops and clean UX design",
                "Separated repos for independent CI/CD deployment and modular scalability",
              ]}
              github="https://github.com/saicharansuddala/spam-detector"
            />
            <ProjectCard 
              title="MelodyHub"
              tech="MongoDB, Express.js, React.js, Node.js, TypeScript, Socket.io, Tailwind CSS, JWT"
              description="A production-grade, full-featured music streaming platform built on the MERN stack with TypeScript for end-to-end type safety. Supports authenticated multi-user sessions, full playlist management, and real-time activity broadcasting."
              highlights={[
                "Implemented secure JWT-based authentication with protected route middleware on the backend",
                "Built real-time currently-playing and activity status with Socket.io across connected clients",
                "Designed RESTful APIs with Express.js handling user profiles, playlists, and music metadata in MongoDB",
                "Fully responsive UI with play, pause, skip, shuffle, repeat, and queue management",
              ]}
              github="https://github.com/saicharansuddala/melodyhub"
            />
            <ProjectCard 
              title="Pricewise"
              tech="MongoDB, Express.js, React.js, Node.js, Web Scraping, Cron Jobs"
              description="A real-time e-commerce price tracking and comparison engine. Users track multiple products and receive automated alerts when prices drop below their set thresholds — powered by scheduled web scraping and a persistent price history database."
              highlights={[
                "Built an automated web scraping pipeline with scheduled cron jobs to fetch live product pricing",
                "Designed a price history dashboard visualising trends over time for each tracked product",
                "Implemented threshold-based alerting logic to notify users of price drops automatically",
                "Persisted all product data, price history, and user watchlists in a MongoDB database",
              ]}
              github="https://github.com/saicharansuddala/pricewise"
            />
          </div>
        </section>

        <div className="section-divider"></div>

        {/* Hackathons Section */}
        <section id="hackathons" className="py-16">
          <SectionHeader title="Hackathons" sub="// 04. Government Challenges" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="cyber-card p-8 border-l-4 border-l-white/20 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h3 className="text-xl font-bold text-white uppercase font-display">Buffalo and Cattle Identifier</h3>
                <span className="text-xs font-mono px-2 py-0.5 border border-white/20 text-white/40 uppercase tracking-wider">Participant — Govt. Hackathon</span>
              </div>
              <p className="text-white/50 font-mono text-sm leading-relaxed">Designed a point-based animal type classifier for automated livestock identification. Proposed an ML and computer vision approach to detect and classify cattle breeds in real-time.</p>
              <p className="text-xs text-white/30 font-mono italic">Participated and presented a working proposal. Did not place.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="cyber-card p-8 border-l-4 border-l-white/20 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h3 className="text-xl font-bold text-white uppercase font-display">Hospital Bed Management</h3>
                <span className="text-xs font-mono px-2 py-0.5 border border-white/20 text-white/40 uppercase tracking-wider">Participant — Govt. Hackathon</span>
              </div>
              <p className="text-white/50 font-mono text-sm leading-relaxed">Designed a web-based system for real-time hospital bed availability tracking, direct patient-doctor connection, and efficient resource allocation across wards.</p>
              <p className="text-xs text-white/30 font-mono italic">Participated and presented a working proposal. Did not place.</p>
            </motion.div>
          </div>
        </section>

        <div className="section-divider"></div>

        {/* Experience Section */}
        <section id="experience" className="py-16">
          <SectionHeader title="Experience" sub="// 05. Virtual Internships" />
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary/50 before:to-transparent">
            
            <TimelineItem 
              title="Software Engineering Virtual Internship"
              company="Electronic Arts (EA) - Forage"
              date="Oct 2025 – Dec 2025"
              description="Feature Proposal writing, Game Object Class design (C++), Inventory System optimization, live bugfix."
            />
            
            <TimelineItem 
              title="Software Engineering Virtual Internship"
              company="British Airways - Forage"
              date="Jan 2026 – Mar 2026"
              description="Defect investigation & fix, material forecasting and maintenance planning."
            />
            
          </div>
        </section>

        <div className="section-divider"></div>

        {/* Certifications Section */}
        <section id="certifications" className="py-16">
          <SectionHeader title="Certifications" sub="// 06. Credentials & Clearances" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
            <CertItem
              title="Harvard CS50x: Introduction to Computer Science (2025)"
              description="Harvard University's rigorous intro to CS covering algorithms, data structures, memory management, web development, and software engineering. Completed ten problem sets and a final project across languages including C, Python, SQL, JavaScript, and HTML/CSS."
              link="https://cs50.harvard.edu/certificates/a73cfcfe-a2f0-4f27-b44d-7358eab58e2a"
            />
            <CertItem
              title="Harvard CS50 AI: Introduction to AI with Python"
              description="Explores the theory and practical application of AI concepts — search algorithms, knowledge representation, uncertainty, machine learning, neural networks, and natural language processing — all implemented in Python."
              status="In Progress"
            />
            <CertItem
              title="Electronic Arts — Software Engineering Job Simulation (Dec 2025)"
              description="Hands-on software engineering simulation with EA via Forage. Covered feature proposal writing, designing and implementing a Game Object Class in C++, refactoring an Inventory System, and performing a live bugfix in a simulated game studio environment."
              code="s8wmNPP8EhXpEYM5W"
            />
            <CertItem
              title="British Airways — Engineering Job Simulation (Mar 2026)"
              description="Engineering simulation with British Airways via Forage focused on real-world airline systems. Covered defect investigation and resolution, material requirements forecasting, and maintenance planning using data-driven analytical approaches."
              code="QPke4Xr7HXZnhdyBM"
            />
            <CertItem
              title="Cisco Networking Academy — Introduction to Cybersecurity"
              description="Foundational cybersecurity course covering the threat landscape, network security, attack types, data privacy, and best practices for protecting systems and infrastructure. Delivered by Cisco's global networking academy."
              status="In Progress"
            />
          </div>
        </section>

        <div className="section-divider"></div>

        {/* Education Section */}
        <section id="education" className="py-16 mb-24">
          <SectionHeader title="Education" sub="// 07. Academic Background" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <EduCard year="2024–2028" degree="BTech CSE (AR/VR)" school="Malla Reddy University, Hyderabad" />
            <EduCard year="2022" degree="Intermediate (Class XII)" school="Alphores Junior College, Karimnagar" />
            <EduCard year="2019" degree="Class 10th" school="ZPHS Thagallapalli" />
          </div>
        </section>
        
        <div className="section-divider"></div>

        {/* Currently Learning Section */}
        <section id="learning" className="py-16">
          <SectionHeader title="Currently Learning" sub="// 08. Active Growth" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Learning items */}
            <div className="space-y-4">
              {[
                {
                  icon: <BookOpen size={18} className="text-primary shrink-0 mt-0.5" />,
                  title: "Harvard CS50 AI: Intro to AI with Python",
                  desc: "Exploring search algorithms, Bayesian inference, machine learning, neural networks, and NLP through Harvard's official AI curriculum.",
                  tag: "In Progress",
                },
                {
                  icon: <Shield size={18} className="text-primary shrink-0 mt-0.5" />,
                  title: "Cisco Cybersecurity + TryHackMe",
                  desc: "Studying network security, ethical hacking, Linux command line, penetration testing, and CTF challenges to build a security-first engineering mindset.",
                  tag: "In Progress",
                },
                {
                  icon: <Cpu size={18} className="text-primary shrink-0 mt-0.5" />,
                  title: "TensorFlow & Deep Learning",
                  desc: "Building hands-on experience with TensorFlow for deep learning — convolutional neural networks, model training pipelines, and deployment.",
                  tag: "Exploring",
                },
                {
                  icon: <Zap size={18} className="text-primary shrink-0 mt-0.5" />,
                  title: "LeetCode — DSA & System Design",
                  desc: "Actively solving data structures and algorithms problems on LeetCode to sharpen problem-solving for top-tier engineering interviews. Covering arrays, trees, graphs, DP, and system design fundamentals.",
                  tag: "Ongoing",
                },
              ].map(({ icon, title, desc, tag }) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="cyber-card p-5 flex gap-4"
                >
                  {icon}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white font-mono font-bold text-sm">{title}</span>
                      <span className="text-xs px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary font-mono uppercase tracking-wide">{tag}</span>
                    </div>
                    <p className="text-white/50 font-mono text-xs leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* GitHub Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-4"
            >
              <div className="cyber-card p-6 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <Github size={20} className="text-primary shrink-0" />
                  <span className="text-primary font-mono text-sm uppercase tracking-widest font-bold">GitHub</span>
                </div>
                <p className="text-white/60 font-mono text-sm leading-relaxed">
                  All projects, experiments, and learning exercises live on GitHub. From full-stack web apps and AR/VR prototypes to cybersecurity tools and AI scripts — the code is open and public.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["React", "Python", "C++", "Unity", "Node.js", "JavaScript"].map(t => (
                    <span key={t} className="text-xs px-2 py-1 border border-primary/20 text-primary/80 font-mono">{t}</span>
                  ))}
                </div>
                <a
                  href="https://github.com/saicharansuddala"
                  target="_blank"
                  rel="noreferrer"
                  className="cyber-button flex items-center justify-center gap-2 w-full mt-auto"
                >
                  <Github size={16} /> View GitHub Profile
                </a>
              </div>

              <div className="cyber-card p-5 flex gap-4">
                <ExternalLink size={18} className="text-primary shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-white font-mono font-bold text-sm">Open Source Contributions</span>
                    <span className="text-xs px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary font-mono uppercase tracking-wide">Ongoing</span>
                  </div>
                  <p className="text-white/50 font-mono text-xs leading-relaxed">Actively targeting beginner-friendly issues in the React ecosystem and developer tooling projects — working towards first merged pull request to build real collaborative coding experience.</p>
                </div>
              </div>

              <div className="cyber-card p-5 flex gap-4">
                <BookOpen size={18} className="text-primary shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-white font-mono font-bold text-sm">Technical Writing</span>
                    <span className="text-xs px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary font-mono uppercase tracking-wide">Ongoing</span>
                  </div>
                  <p className="text-white/50 font-mono text-xs leading-relaxed">Documenting project breakdowns, engineering learnings, and insights as articles — a skill international teams value for async communication and knowledge sharing.</p>
                </div>
              </div>

            </motion.div>
          </div>
        </section>

        <div className="section-divider"></div>

        {/* Contact Section */}
        <section id="contact" className="py-16 mb-8">
          <SectionHeader title="Contact Me" sub="// 09. Get In Touch" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-white/70 font-mono leading-relaxed">
                {">"} Open to full-stack development roles, cybersecurity opportunities, AR/VR engineering projects, and freelance collaborations. Let's build something powerful.
              </p>
              <div className="space-y-4 mt-8">
                <a href="mailto:saicharansuddala2007@gmail.com" className="flex items-center gap-4 cyber-card p-4 hover:border-primary/60 transition-colors group">
                  <Mail className="text-primary shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-white/40 font-mono uppercase tracking-widest mb-0.5">Email</p>
                    <p className="text-white font-mono text-sm group-hover:text-primary transition-colors">saicharansuddala2007@gmail.com</p>
                  </div>
                </a>
                <a href="tel:+919182266842" className="flex items-center gap-4 cyber-card p-4 hover:border-primary/60 transition-colors group">
                  <Phone className="text-primary shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-white/40 font-mono uppercase tracking-widest mb-0.5">Phone</p>
                    <p className="text-white font-mono text-sm group-hover:text-primary transition-colors">+91 9182266842</p>
                  </div>
                </a>
                <a href="https://github.com/saicharansuddala" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 cyber-card p-4 hover:border-primary/60 transition-colors group">
                  <Github className="text-primary shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-white/40 font-mono uppercase tracking-widest mb-0.5">GitHub</p>
                    <p className="text-white font-mono text-sm group-hover:text-primary transition-colors">github.com/saicharansuddala</p>
                  </div>
                </a>
                <a href="https://www.linkedin.com/in/SaicharanSuddala" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 cyber-card p-4 hover:border-primary/60 transition-colors group">
                  <Linkedin className="text-primary shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-white/40 font-mono uppercase tracking-widest mb-0.5">LinkedIn</p>
                    <p className="text-white font-mono text-sm group-hover:text-primary transition-colors">linkedin.com/in/SaicharanSuddala</p>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-white/5 text-muted-foreground font-mono text-sm">
          <p>© {new Date().getFullYear()} Saicharan Suddala. All rights reserved.</p>
        </footer>

      </main>
    </div>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.open(`mailto:saicharansuddala2007@gmail.com?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setName(""); setEmail(""); setMessage("");
  };

  const inputClass = "w-full bg-black/50 border border-white/10 text-white font-mono text-sm px-4 py-3 rounded-none focus:outline-none focus:border-primary transition-colors placeholder:text-white/25";

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="cyber-card p-8 space-y-5"
    >
      <div>
        <label className="text-xs text-primary font-mono uppercase tracking-widest block mb-2">Your Name</label>
        <input
          type="text"
          required
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter your name"
          className={inputClass}
        />
      </div>
      <div>
        <label className="text-xs text-primary font-mono uppercase tracking-widest block mb-2">Email Address</label>
        <input
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={inputClass}
        />
      </div>
      <div>
        <label className="text-xs text-primary font-mono uppercase tracking-widest block mb-2">Message</label>
        <textarea
          required
          rows={5}
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="What would you like to say?"
          className={`${inputClass} resize-none`}
        />
      </div>
      <button
        type="submit"
        className="w-full bg-primary text-white font-mono font-bold uppercase tracking-widest py-3 px-6 hover:bg-primary/80 transition-colors flex items-center justify-center gap-2"
      >
        {sent ? "Message Sent — Check Your Email Client" : (
          <><ChevronRight size={16} /> Send Message</>
        )}
      </button>
    </motion.form>
  );
}

function SectionHeader({ title, sub }: { title: string, sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="mb-12"
    >
      {sub && (
        <p className="text-primary font-mono text-sm uppercase tracking-widest mb-1">{sub}</p>
      )}
      <h2 className="text-4xl md:text-5xl font-display font-black text-white uppercase flex items-center gap-4">
        <span className="w-1 h-10 bg-primary inline-block rounded-sm shrink-0"></span>
        {title}
      </h2>
      <div className="mt-4 h-px bg-gradient-to-r from-primary/60 via-primary/20 to-transparent"></div>
    </motion.div>
  );
}

function SkillCategory({ title, icon, skills }: { title: string, icon: React.ReactNode, skills: string[] }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="cyber-card p-6"
    >
      <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="text-xl font-bold text-white font-display uppercase tracking-wider">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map(s => (
          <span key={s} className="text-xs font-mono bg-white/5 border border-white/10 px-2 py-1 text-white/80">
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function ProjectCard({ title, tech, description, highlights, github }: { title: string, tech: string, description: string, highlights: string[], github: string }) {
  const tags = tech.split(",").map(t => t.trim());
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="cyber-card group"
    >
      <div className="p-8 md:p-10 flex flex-col md:flex-row justify-between gap-6 items-start md:items-center border-b border-white/5">
        <div className="space-y-3">
          <h3 className="text-3xl font-display font-bold text-white group-hover:text-primary transition-colors">{title}</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => (
              <span key={tag} className="text-xs font-mono px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary uppercase tracking-wide">{tag}</span>
            ))}
          </div>
        </div>
        <a href={github} target="_blank" rel="noreferrer" className="cyber-button flex items-center gap-2 whitespace-nowrap shrink-0">
          <Github size={16} /> View Repository
        </a>
      </div>
      <div className="p-8 md:p-10 bg-black/40 grid grid-cols-1 md:grid-cols-2 gap-8">
        <p className="text-white/65 font-mono text-sm leading-relaxed">{description}</p>
        <ul className="space-y-2">
          {highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm font-mono text-white/70">
              <ChevronRight size={14} className="text-primary mt-0.5 shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function TimelineItem({ title, company, date, description }: { title: string, company: string, date: string, description: string }) {
  return (
    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary bg-background shadow-[0_0_10px_hsl(var(--primary)/0.5)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
        <div className="w-3 h-3 bg-primary rounded-full"></div>
      </div>
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] cyber-card p-6"
      >
        <div className="flex flex-col gap-1 mb-3">
          <span className="text-primary font-mono text-xs uppercase tracking-widest">{date}</span>
          <h3 className="font-bold text-xl text-white uppercase font-display">{title}</h3>
          <span className="text-white/60 font-mono text-sm">{company}</span>
        </div>
        <p className="text-white/80 font-mono text-sm leading-relaxed">
          {description}
        </p>
      </motion.div>
    </div>
  );
}

function CertItem({ title, description, link, status, code }: { title: string, description: string, link?: string, status?: string, code?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-white/5 border border-white/10 p-5 flex flex-col gap-3 hover:bg-white/10 transition-colors"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-white font-bold font-mono text-sm leading-snug">{title}</span>
        {link && (
          <a href={link} target="_blank" rel="noreferrer" className="text-primary hover:text-white transition-colors shrink-0 mt-0.5">
            <ExternalLink size={16} />
          </a>
        )}
      </div>
      <p className="text-white/55 font-mono text-xs leading-relaxed border-l-2 border-primary/40 pl-3">{description}</p>
      <div className="flex flex-wrap items-center gap-3">
        {status && <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 uppercase tracking-wider">[{status}]</span>}
        {code && <span className="text-xs text-white/30 font-mono">Verification: {code}</span>}
      </div>
    </motion.div>
  );
}

function EduCard({ year, degree, school }: { year: string, degree: string, school: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="cyber-card p-6 border-t-2 border-t-primary"
    >
      <span className="text-primary font-mono text-sm block mb-2">{year}</span>
      <h3 className="text-lg font-bold text-white mb-2 uppercase font-display">{degree}</h3>
      <p className="text-white/60 font-mono text-sm">{school}</p>
    </motion.div>
  );
}
