
import React from 'react';
import { Github, Linkedin, Twitter, ArrowRight, Code2, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="relative pt-32 pb-12 overflow-hidden bg-cover bg-center bg-fixed" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop")' }}>
        {/* Dark Overlay to ensure readability over parallax image */}
        <div className="absolute inset-0 bg-white/95 dark:bg-black/95 backdrop-blur-md"></div>
        
        {/* Decorative Gradients */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none z-0"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        
        {/* Massive Call to Action */}
        <div className="mb-32">
            <h2 className="text-[12vw] leading-[0.8] font-display font-bold text-slate-900 dark:text-white tracking-tighter mb-10">
                Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Create</span> <br />
                The Future.
            </h2>
            <div className="flex flex-col md:flex-row items-start gap-10">
                <a 
                    href="/contact" 
                    className="group inline-flex items-center gap-4 px-12 py-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-2xl font-bold rounded-full hover:scale-105 transition-transform duration-300"
                >
                    Start a Project
                    <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </a>
                <a 
                    href="mailto:hello@devfolio.global" 
                    className="inline-flex items-center gap-4 px-12 py-6 border-2 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-2xl font-bold rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                >
                    hello@devfolio.global
                </a>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 border-t border-gray-200 dark:border-white/10 pt-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="bg-primary/10 p-3 rounded-xl group-hover:bg-primary/20 transition-colors">
                <Code2 size={28} className="text-primary" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-slate-800 dark:text-white">
                DevSN
              </span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-md">
              A digital design and engineering studio crafting immersive web experiences for forward-thinking brands.
            </p>
            <div className="flex space-x-4">
              <a href="https://github.com/sofyan-ahmed511" className="p-3 rounded-full bg-gray-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/sofyan-ahmed-20404b279/" className="p-3 rounded-full bg-gray-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-[#0077b5] hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-3 rounded-full bg-gray-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Sitemaps */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-8">Sitemap</h3>
            <ul className="space-y-4 text-slate-600 dark:text-slate-400">
              <li><Link to="/" className="hover:text-primary transition-colors block py-1">Home</Link></li>
              <li><Link to="/projects" className="hover:text-primary transition-colors block py-1">Work</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors block py-1">About</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors block py-1">Contact</Link></li>
            </ul>
          </div>

          {/* Socials/Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-8">Socials</h3>
            <ul className="space-y-4 text-slate-600 dark:text-slate-400">
              <li><a href="https://www.linkedin.com/in/sofyan-ahmed-20404b279/" className="hover:text-primary transition-colors block py-1">LinkedIn</a></li>
              <li><a href="https://github.com/sofyan-ahmed511" className="hover:text-primary transition-colors block py-1">GitHub</a></li>
              <li><a href="https://www.instagram.com/sofyan_a_hmed?igsh=MXcwZWZrdWJ2M3I1Yg==" className="hover:text-primary transition-colors block py-1">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors block py-1">Twitter</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-8">Newsletter</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Subscribe for the latest design trends and tech insights. No spam, ever.
            </p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="email@address.com" 
                className="w-full pl-6 pr-32 py-4 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary text-slate-900 dark:text-white"
              />
              <button 
                type="submit"
                className="absolute right-2 top-2 bottom-2 px-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:scale-105 transition-transform"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 mt-12 border-t border-gray-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 font-medium">
            © {new Date().getFullYear()} DevSN Global. All rights reserved.
          </p>
          <div className="flex space-x-8 text-slate-500 font-medium">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
