
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu as MenuIcon, X, Code2, Github, Linkedin, Moon, Sun, ArrowRight, Home, Briefcase, User, Mail, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const location = useLocation();

  // Scroll Progress Logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Desktop Links (Minimal)
  const desktopLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/projects' },
  ];

  // Full Menu Links
  const menuLinks = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Products', path: '/projects', icon: <Briefcase size={18} /> },
    { name: 'About Me', path: '/about', icon: <User size={18} /> },
    { name: 'Contact', path: '/contact', icon: <Mail size={18} /> },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled
            ? 'bg-white/95 dark:bg-black/95 border-b border-gray-200 dark:border-white/5 py-3'
            : 'bg-transparent py-6'
          }`}
      >
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10">
          <div className="flex items-center justify-between relative">
            {/* Logo */}
            <div className="flex-shrink-0 z-50">
              <Link to="/" className="flex items-center space-x-3 group relative">
                <div className="bg-primary/10 p-2.5 rounded-xl group-hover:bg-primary/20 transition-colors">
                  <Code2 size={26} className="text-primary" />
                </div>
                <span className="font-display font-bold text-2xl tracking-tight text-slate-800 dark:text-white">
                  Dev_SN
                </span>
              </Link>
            </div>

            {/* Center: Minimal Links with Watery Animation */}
            <div className="hidden md:flex items-center justify-center absolute left-1/2 transform -translate-x-1/2">
              <div className="flex items-center p-1.5 rounded-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/5 shadow-sm">
                {desktopLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onMouseEnter={() => setHoveredPath(link.path)}
                      onMouseLeave={() => setHoveredPath(null)}
                      className={`relative px-8 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 z-10 ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                      {link.path === hoveredPath && (
                        <motion.div
                          layoutId="navbar-hover"
                          className="absolute inset-0 bg-gray-100 dark:bg-white/10 rounded-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          // "Watery" fluid transition
                          transition={{ type: "spring", stiffness: 150, damping: 18, mass: 0.8 }}
                        />
                      )}
                      {isActive && !hoveredPath && (
                        <motion.div
                          layoutId="navbar-active"
                          className="absolute inset-0 bg-gray-100 dark:bg-white/10 rounded-full"
                          transition={{ type: "spring", stiffness: 150, damping: 18, mass: 0.8 }}
                        />
                      )}
                      <span className="relative z-20">{link.name}</span>
                    </Link>
                  );
                })}

                {/* Separator */}
                <div className="w-px h-5 bg-gray-200 dark:bg-white/10 mx-2"></div>

                {/* Theme Actions */}
                <div className="flex items-center gap-1 pr-1">
                  <button
                    onClick={toggleTheme}
                    className="p-2.5 rounded-full text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-all"
                    aria-label="Toggle Theme"
                  >
                    {isDark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-indigo-600" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Menu Button */}
            <div className="relative z-50">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`hidden md:flex items-center gap-3 px-6 py-2.5 rounded-full border transition-all duration-300 w-32 justify-between ${isMenuOpen
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                    : 'bg-white dark:bg-white/5 text-slate-900 dark:text-white border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/10'
                  }`}
              >
                <span className="font-bold text-sm">Menu</span>
                {isMenuOpen ? <X size={18} /> : <MenuIcon size={18} />}
              </button>

              {/* Mobile Hamburger (visible only on mobile) */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex md:hidden items-center justify-center p-2 rounded-xl bg-white/50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-white/10 focus:outline-none"
              >
                {isMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
              </button>

              {/* Popup Menu */}
              <AnimatePresence>
                {isMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-4 w-[300px] bg-white dark:bg-[#0a0a0a] rounded-3xl border border-gray-200 dark:border-white/10 shadow-2xl overflow-hidden p-4 flex flex-col gap-2"
                  >
                    <div className="px-2 py-2 mb-2 border-b border-gray-100 dark:border-white/5">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Navigation</span>
                    </div>

                    {menuLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all ${location.pathname === link.path
                            ? 'bg-primary/10 text-primary'
                            : 'hover:bg-gray-50 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300'
                          }`}
                      >
                        {link.icon}
                        <span className="font-bold">{link.name}</span>
                      </Link>
                    ))}

                    <div className="mt-2 pt-4 border-t border-gray-100 dark:border-white/5 flex gap-2">
                      <a href="https://github.com/sofyan-ahmed511" target="_blank" rel="noreferrer" className="flex-1 py-3 rounded-xl bg-gray-50 dark:bg-white/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-colors">
                        <Github size={20} />
                      </a>
                      <a href="https://www.linkedin.com/in/sofyan-ahmed-20404b279/" target="_blank" rel="noreferrer" className="flex-1 py-3 rounded-xl bg-gray-50 dark:bg-white/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-[#0077b5] hover:text-white transition-colors">
                        <Linkedin size={20} />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Scroll Progress Bar - Vibrant RGB Animated Line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-cyan-500 via-blue-500 via-purple-500 to-red-500 bg-[length:200%_auto] animate-gradient-x origin-left"
          style={{ scaleX }}
        />
      </nav>
    </>
  );
};

export default Navbar;
