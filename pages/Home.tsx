
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Layout, Smartphone, TrendingUp, ArrowUpRight, Activity, Award, PenTool } from 'lucide-react';
import { PROJECTS } from '../types';
import { motion, useScroll, useTransform } from 'framer-motion';

// Code Data for Typewriter Effect
const codeLines = [
  [
    { text: "interface", className: "text-purple-400 mr-2" },
    { text: "Developer", className: "text-yellow-300" },
    { text: " {", className: "text-slate-400" },
  ],
  [
    { text: "  name", className: "text-blue-300" },
    { text: ": ", className: "text-slate-400" },
    { text: "'DevFolio'", className: "text-green-400" },
    { text: ";", className: "text-slate-400" },
  ],
  [
    { text: "  skills", className: "text-blue-300" },
    { text: ": [", className: "text-slate-400" },
    { text: "'React'", className: "text-orange-400" },
    { text: ", ", className: "text-slate-400" },
    { text: "'Next'", className: "text-orange-400" },
    { text: ", ", className: "text-slate-400" },
    { text: "'TS'", className: "text-orange-400" },
    { text: "];", className: "text-slate-400" },
  ],
  [
    { text: "  passion", className: "text-blue-300" },
    { text: ": ", className: "text-slate-400" },
    { text: "Infinity", className: "text-purple-400" },
    { text: ";", className: "text-slate-400" },
  ],
  [
    { text: "}", className: "text-slate-400" },
  ],
  [
    { text: "", className: "" }
  ],
  [
    { text: "const ", className: "text-purple-400" },
    { text: "createExperience ", className: "text-blue-400" },
    { text: "= ", className: "text-white" },
    { text: "async ", className: "text-yellow-300" },
    { text: "() ", className: "text-white" },
    { text: "=> ", className: "text-purple-400" },
    { text: " {", className: "text-slate-400" },
  ],
  [
    { text: "  await ", className: "text-purple-400" },
    { text: "magic", className: "text-blue-300" },
    { text: ".", className: "text-white" },
    { text: "init", className: "text-yellow-300" },
    { text: "();", className: "text-white" },
  ],
  [
    { text: "  // Rendering future...", className: "text-slate-500 italic" },
  ],
  [
    { text: "}", className: "text-slate-400" },
  ]
];

const TypewriterCode = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Calculate total characters
    const totalChars = codeLines.reduce((acc, line) =>
      acc + line.reduce((lAcc, t) => lAcc + t.text.length, 0), 0);

    // Typing delay
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setIndex(prev => {
          if (prev >= totalChars) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 40); // 40ms per character
      return () => clearInterval(interval);
    }, 500); // Initial delay

    return () => clearTimeout(timeout);
  }, []);

  let currentGlobalIndex = 0;

  return (
    <div className="font-mono text-sm leading-relaxed text-slate-300 whitespace-pre-wrap">
      {codeLines.map((line, lineIdx) => (
        <div key={lineIdx} className="min-h-[1.5em] flex flex-wrap">
          {line.map((token, tokenIdx) => {
            const start = currentGlobalIndex;
            const end = start + token.text.length;
            currentGlobalIndex = end;

            if (index >= end) {
              return <span key={tokenIdx} className={token.className}>{token.text}</span>;
            } else if (index > start) {
              return <span key={tokenIdx} className={token.className}>{token.text.slice(0, index - start)}</span>;
            }
            return null;
          })}
          {/* Cursor Logic: Show cursor on the current active line */}
          {lineIdx === codeLines.findIndex((l, i) => {
            const lineLength = l.reduce((a, b) => a + b.text.length, 0);
            const previousLinesLength = codeLines.slice(0, i).reduce((acc, ln) => acc + ln.reduce((la, t) => la + t.text.length, 0), 0);
            return index >= previousLinesLength && index < previousLinesLength + lineLength;
          }) && (
              <motion.span
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  times: [0, 0.5, 0.5, 1],
                  ease: "linear"
                }}
                className="inline-block w-2 h-4 bg-primary ml-1 align-middle self-center"
              />
            )}
          {/* Show cursor at the very end when finished */}
          {index >= currentGlobalIndex && lineIdx === codeLines.length - 1 && (
            <motion.span
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                times: [0, 0.5, 0.5, 1],
                ease: "linear"
              }}
              className="inline-block w-2 h-4 bg-primary ml-1 align-middle self-center"
            />
          )}
        </div>
      ))}
    </div>
  );
};

const Home: React.FC = () => {
  const webProjects = PROJECTS.filter(p => p.category === 'Web App' || p.category === 'Design').slice(0, 4);

  const techStack = [
    "React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "GraphQL", "Docker", "AWS", "Figma", "Three.js", "PostgreSQL", "Firebase", "Rust", "WebAssembly"
  ];

  // Parallax Logic for Section 3
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div className="w-full overflow-hidden">
      {/* GLOBAL BACKGROUND */}
      <div className="fixed inset-0 -z-10 bg-gray-50 dark:bg-[#030303]">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] animate-blob mix-blend-multiply dark:mix-blend-screen"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-[120px] animate-blob animation-delay-2000 mix-blend-multiply dark:mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      {/* SECTION 1: HERO - FULL WIDTH SPLIT */}
      <section className="relative min-h-[90vh] flex flex-col justify-center pt-32 pb-12 lg:pt-0 lg:pb-0">
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20 flex-grow flex items-center">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 w-full">

            {/* Left Side - Content */}
            <div className="w-full lg:w-1/2 text-center lg:text-left flex flex-col justify-center lg:pr-12 order-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 self-center lg:self-start px-5 py-2.5 rounded-full bg-slate-900/5 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-sm font-bold mb-8 backdrop-blur-sm"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                Available for New Projects
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-6xl md:text-8xl lg:text-[7rem] font-display font-bold tracking-tighter text-slate-900 dark:text-white mb-8 leading-[0.9]"
              >
                SOFYAN <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                  Front-end developer.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-2 text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed font-light"
              >
                A multidisciplinary frontend engineer crafting pixel-perfect, scalable, and accessible web interfaces for the global market.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start"
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-lg hover:scale-105 transition-all shadow-2xl shadow-primary/20"
                >
                  View My Work <ArrowRight size={22} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-transparent border-2 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-bold text-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-all backdrop-blur-sm"
                >
                  Let's Talk
                </Link>
              </motion.div>
            </div>

            {/* Right Side - Visuals */}
            <div className="w-full lg:w-1/2 relative h-[80vh] flex items-center justify-center lg:justify-center perspective-1000 order-2">
              {/* Abstract Background Grid for depth */}
              <div className="absolute inset-0 opacity-20 dark:opacity-30" style={{ backgroundImage: 'radial-gradient(circle, #6366f1 1.5px, transparent 1.5px)', backgroundSize: '24px 24px', maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)' }}></div>

              <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">

                {/* Main Floating Terminal */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0, y: [0, -10, 0] }}
                  transition={{
                    opacity: { duration: 0.8 },
                    scale: { duration: 0.8 },
                    rotateX: { duration: 0.8 },
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="relative w-[90%] z-20 bg-[#0f172a] rounded-xl border border-white/10 shadow-2xl overflow-hidden"
                >
                  {/* Terminal Header */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/5">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    </div>
                    <div className="ml-auto text-xs font-mono text-slate-500">App.tsx</div>
                  </div>

                  {/* Terminal Content - Animated Typewriter */}
                  <div className="p-6 h-[320px] overflow-hidden">
                    <TypewriterCode />
                  </div>
                </motion.div>

                {/* Floating Element 1 - Users (Transparent/Glass) */}
                <motion.div
                  animate={{ x: [-10, 10, -10], y: [10, -10, 10] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -right-2 top-20 z-30"
                >
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-xl flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                        <Activity size={18} />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 uppercase tracking-wider font-bold">Velocity</div>
                        <div className="text-white font-mono font-bold">100ms</div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Element 2 - Tech Badge (Transparent) */}
                <motion.div
                  animate={{ y: [15, -15, 15], rotate: [-5, 5, -5] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -left-6 bottom-24 z-30"
                >
                  <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg">
                      <Award size={20} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-white uppercase">Best Design</span>
                      <span className="text-[10px] text-slate-400">Awwwards 2024</span>
                    </div>
                  </div>
                </motion.div>

              </div>
            </div>

          </div>
        </div>

        {/* Trusted By Ticker - Integrated in Hero */}
        <div className="w-full mt-16 lg:mt-0 border-t border-gray-100 dark:border-white/5 pt-8 pb-4">
          <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20">
            <p className="text-center lg:text-left text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Trusted by innovative teams at</p>
            <div className="flex flex-wrap justify-center lg:justify-between items-center gap-8 lg:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {['Google', 'Microsoft', 'Spotify', 'Airbnb', 'Stripe'].map(brand => (
                <span key={brand} className="text-2xl font-display font-bold text-slate-900 dark:text-white">{brand}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MARQUEE */}
      <section className="py-12 bg-white dark:bg-black border-y border-gray-100 dark:border-white/5 overflow-hidden">
        <div className="flex w-full whitespace-nowrap overflow-hidden">
          <div className="flex animate-scroll items-center gap-20 min-w-full pl-20">
            {[...techStack, ...techStack, ...techStack].map((tech, i) => (
              <div key={i} className="flex items-center gap-4 text-2xl md:text-3xl font-display font-bold text-slate-300 dark:text-white/20 uppercase hover:text-slate-900 dark:hover:text-white transition-colors cursor-default">
                {tech} <span className="w-2 h-2 rounded-full bg-primary/50"></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: IMMERSIVE CASE STUDY (PARALLAX) */}
      <section className="relative w-full h-[90vh] overflow-hidden flex items-center justify-center bg-black">
        <motion.div
          style={{ y: parallaxY }}
          className="absolute inset-0 w-full h-[120%] bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center bg-fixed opacity-70"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
        </motion.div>

        <div className="relative z-10 text-center text-white max-w-5xl px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block py-2 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-bold tracking-widest uppercase mb-6"
          >
            Featured Project
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-9xl font-display font-bold mb-8"
          >
            FutureTech
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-3xl text-white/80 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
          >
            A revolutionary AI-driven analytics platform serving 1M+ daily users.
            Built with Next.js 14 and WebGL.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/projects" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform">
              View Case Study <ArrowUpRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: PHILOSOPHY (STICKY SCROLL) */}
      <section className="py-40 bg-gray-50 dark:bg-[#050505] relative">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20 flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3 lg:sticky lg:top-40 h-fit">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Philosophy</span>
            <h2 className="text-5xl font-display font-bold text-slate-900 dark:text-white mt-4 mb-8">
              The core values that drive every pixel.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Great software is not just about code. It's about empathy, precision, and the relentless pursuit of perfection.
            </p>
          </div>
          <div className="lg:w-2/3 space-y-32">
            {[
              { title: "User-Centric First", desc: "Every decision starts with the user. I believe that technology should adapt to humans, not the other way around. Accessibility and usability are non-negotiable." },
              { title: "Performance is a Feature", desc: "A beautiful site that loads slowly is a failed site. I optimize for Core Web Vitals, 60fps animations, and efficient bundles to ensure instant interactions." },
              { title: "Scalable Architecture", desc: "I write code for the future. Modular components, strict typing, and automated testing ensure that the codebase can grow without becoming a legacy nightmare." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-20%" }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-4xl md:text-6xl font-display font-bold text-slate-900 dark:text-white mb-6">0{i + 1}. {item.title}</h3>
                <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: BENTO GRID SERVICES (Improved Transitions & Backgrounds) */}
      <section className="py-32 w-full bg-white dark:bg-black border-t border-gray-100 dark:border-white/5">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Expertise</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 dark:text-white mt-4">Capabilities</h2>
            </div>
            <Link to="/contact" className="hidden md:flex items-center gap-2 text-lg font-bold border-b border-slate-900 dark:border-white pb-1">
              Start a Project <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[350px]">
            {/* Card 1 - Frontend */}
            <motion.div
              whileHover={{ scale: 1.02, borderColor: "#38bdf8" }}
              className="md:col-span-2 row-span-1 bg-gray-50 dark:bg-[#0a0a0a] rounded-[2rem] p-10 relative overflow-hidden group cursor-pointer border border-transparent transition-all duration-300"
            > 
              {/* Dot Pattern Background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ backgroundImage: 'radial-gradient(circle, #38bdf8 1.5px, transparent 1.5px)', backgroundSize: '16px 16px' }}></div>

              <div className="relative z-10 h-full flex flex-col justify-between group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-500">
                <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Layout size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-4">Frontend Architecture</h3>
                  <p className="opacity-70 text-lg">
                    Building scalable, maintainable front-end systems using React, Next.js, and modern state management libraries.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Card 2 - Design */}
            <motion.div
              whileHover={{ scale: 1.02, borderColor: "#a855f7" }}
              className="md:col-span-1 bg-gray-50 dark:bg-[#0a0a0a] rounded-[2rem] p-10 relative overflow-hidden group cursor-pointer border border-transparent transition-all duration-300"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ backgroundImage: 'radial-gradient(circle, #a855f7 1.5px, transparent 1.5px)', backgroundSize: '16px 16px' }}></div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all">
                  <PenTool size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">UI/UX Design</h3>
                  <p className="text-slate-500 dark:text-slate-400">Pixel-perfect implementation.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 3 - Performance */}
            <motion.div
              whileHover={{ scale: 1.02, borderColor: "#eab308" }}
              className="md:col-span-1 bg-slate-900 dark:bg-white rounded-[2rem] p-10 relative overflow-hidden group cursor-pointer border border-transparent transition-all duration-300"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ backgroundImage: 'radial-gradient(circle, #eab308 1.5px, transparent 1.5px)', backgroundSize: '16px 16px' }}></div>
              <div className="relative z-10 h-full flex flex-col justify-between text-white dark:text-slate-900">
                <div className="w-16 h-16 bg-white/10 dark:bg-black/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-black dark:group-hover:bg-black dark:group-hover:text-white transition-all">
                  <Zap size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Performance</h3>
                  <p className="opacity-70">Core Web Vitals optimization.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 4 - Mobile */}
            <motion.div
              whileHover={{ scale: 1.02, borderColor: "#ec4899" }}
              className="md:col-span-1 bg-gray-50 dark:bg-[#0a0a0a] rounded-[2rem] p-10 relative overflow-hidden group cursor-pointer border border-transparent transition-all duration-300"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ backgroundImage: 'radial-gradient(circle, #ec4899 1.5px, transparent 1.5px)', backgroundSize: '16px 16px' }}></div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="w-16 h-16 bg-pink-500/10 rounded-2xl flex items-center justify-center text-pink-500 group-hover:bg-pink-500 group-hover:text-white transition-all">
                  <Smartphone size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Mobile Native</h3>
                  <p className="text-slate-500 dark:text-slate-400">React Native & Expo.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 5 - Backend/Strategy */}
            <motion.div
              whileHover={{ scale: 1.02, borderColor: "#f97316" }}
              className="md:col-span-3 bg-gray-50 dark:bg-[#0a0a0a] rounded-[2rem] p-10 relative overflow-hidden group cursor-pointer border border-transparent transition-all duration-300"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ backgroundImage: 'radial-gradient(circle, #f97316 1.5px, transparent 1.5px)', backgroundSize: '16px 16px' }}></div>
              <div className="relative z-10 h-full flex flex-row items-center gap-10 group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-500">
                <div className="shrink-0 w-20 h-20 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <TrendingUp size={40} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-3">Technical Strategy</h3>
                  <p className="opacity-70 text-lg max-w-2xl">
                    Beyond coding, I help teams select the right tech stack, set up CI/CD pipelines, and establish coding standards that scale.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SELECTED WORK (Grid Layout) */}
      <section className="py-20 bg-slate-50 dark:bg-[#050505] min-h-screen">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20">
          {/* Header with increased margin */}
          <div className="mb-24">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Portfolio</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 dark:text-white mt-3">Selected Works</h2>
            <p className="text-slate-500 dark:text-slate-400 text-xl mt-4 max-w-2xl">
              A collection of projects exploring the boundaries of design and engineering.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
            {webProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-white/5 mb-8">
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/30 transition-all z-10 duration-500"></div>
                  <img src='https://i.ibb.co/5WFV3jbb/Sharereenshot.jpg' alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <Link to="/projects" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-20 h-20 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
                    <ArrowUpRight size={32} className="text-white" />
                  </Link>
                </div>
                <div>
                  <h3 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">Nike online store</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map(tech => (
                      <span key={tech} className="px-3 py-1 rounded-full border border-gray-200 dark:border-white/10 text-xs font-bold text-slate-500 dark:text-slate-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">Modern and responsive design for the best Nike shoe store</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <div className="mt-20 flex justify-center">
            <Link to="/projects" className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white font-bold text-lg hover:scale-105 transition-all">
              View Complete Archive <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: AWARDS & RECOGNITION */}
      <section className="py-32 bg-white dark:bg-black border-t border-gray-200 dark:border-white/5">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Recognition</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mt-4 mb-6">Awards & <br />Honors</h2>
              <p className="text-slate-500 dark:text-slate-400 text-lg">
                Validation of quality and innovation from the industry's leading organizations.
              </p>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
              {[
                { award: "Awwwards Site of the Day", project: "FutureTech", year: "2023" },
                { award: "FWA of the Month", project: "Zen App", year: "2022" },
                { award: "CSS Design Awards", project: "Portfolio V1", year: "2021" },
                { award: "Best Mobile UX", project: "HealthPulse", year: "2021" }
              ].map((item, i) => (
                <div key={i} className="border-t border-gray-200 dark:border-white/10 pt-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{item.award}</h3>
                    <span className="text-sm font-mono text-slate-400">{item.year}</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">For {item.project}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: PROCESS */}
      <section className="py-32 relative overflow-hidden bg-slate-900 dark:bg-[#080808]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
          <div className="text-center mb-20 text-white">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Workflow</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3">From Concept to Deploy</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discover", desc: "User Research & Strategy" },
              { step: "02", title: "Design", desc: "Wireframing & Prototyping" },
              { step: "03", title: "Develop", desc: "Clean Code & Testing" },
              { step: "04", title: "Deploy", desc: "Launch & Optimization" }
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="text-8xl font-display font-bold text-white/5 absolute -top-10 -left-4 -z-10 group-hover:text-primary/10 transition-colors duration-500">{item.step}</div>
                <div className="bg-white/5 backdrop-blur-sm border border-white/5 p-8 rounded-2xl hover:border-primary/50 transition-all duration-300 h-full">
                  <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CTA - FULL SCREEN PARALLAX */}
      <section className="w-full h-screen relative flex items-center justify-center overflow-hidden bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('pages/images/ss-dark.png')" }}>
        <div className="absolute inset-0  backdrop-blur-[6px] z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/5 via-blue-900/40 to-black/80 z-0"></div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h2 className="text-6xl md:text-8xl font-display font-bold text-white mb-8 tracking-tight">
            Let's build something <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">extraordinary.</span>
          </h2>
          <p className="text-xl md:text-3xl text-blue-100/80 mb-16 max-w-3xl mx-auto font-light">
            Available for freelance projects and team collaborations.
            Your next big idea deserves a world-class implementation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/contact"
              className="px-12 py-6 bg-white text-blue-900 rounded-full font-bold text-xl shadow-[0_0_50px_rgba(255,255,255,0.3)] hover:scale-110 transition-transform duration-300 hover:shadow-[0_0_80px_rgba(255,255,255,0.5)]"
            >
              Start a Project
            </Link>
            <a
              href="mailto:hello@devfolio.global"
              className="px-12 py-6 bg-transparent border-2 border-white/20 text-white rounded-full font-bold text-xl hover:bg-white/10 transition-colors backdrop-blur-md"
            >
              hello@devfolio.global
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
