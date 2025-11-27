
import React, { useState } from 'react';
import { Mail, MapPin, Send, MessageSquare, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQs = [
    { question: "Are you available for freelance work?", answer: "Yes, I am currently accepting new projects. My capacity varies, so please reach out to check availability for your specific timeline." },
    { question: "What is your typical process?", answer: "I follow a structured double-diamond process: Discover (Research), Define (Strategy), Develop (Design & Code), and Deliver (Launch & Optimize)." },
    { question: "Do you work with agencies?", answer: "Absolutely. I often partner with design agencies and consultancies to provide specialized frontend engineering expertise." },
    { question: "What are your rates?", answer: "I generally work on a project-based fixed fee for defined scopes, or a weekly retainer for ongoing consulting. Contact me for a custom quote." }
];

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left - Info & FAQs */}
          <div>
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl md:text-8xl font-display font-bold text-slate-900 dark:text-white mb-8"
            >
                Let's Talk
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-slate-600 dark:text-slate-400 mb-16 text-xl leading-relaxed max-w-xl"
            >
              Interested in working together? Fill out the form or send me an email. I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </motion.p>
            
            <div className="space-y-12 mb-20">
              <div className="flex flex-col gap-2">
                  <span className="text-sm font-bold uppercase tracking-wider text-slate-400">Email</span>
                  <a href="mailto:hello@devfolio.global" className="text-2xl font-bold text-slate-900 dark:text-white hover:text-primary transition-colors">
                    sofyanahmed101@gmail.com
                  </a>
              </div>
              <div className="flex flex-col gap-2">
                  <span className="text-sm font-bold uppercase tracking-wider text-slate-400">Socials</span>
                  <div className="flex gap-6 text-lg font-medium text-slate-900 dark:text-white">
                      <a href="https://www.linkedin.com/in/sofyan-ahmed-20404b279/" className="hover:text-primary transition-colors">LinkedIn</a>
                      <a href="https://github.com/sofyan-ahmed511" className="hover:text-primary transition-colors">GitHup</a>
                      <a href="https://www.instagram.com/sofyan_a_hmed?igsh=MXcwZWZrdWJ2M3I1Yg==" className="hover:text-primary transition-colors">Instagram</a>
                  </div>
              </div>
            </div>

            {/* FAQs */}
            <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Frequently Asked Questions</h3>
                <div className="space-y-4">
                    {FAQs.map((faq, index) => (
                        <div key={index} className="border-b border-gray-200 dark:border-white/10 pb-4">
                            <button 
                                onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                                className="w-full flex justify-between items-center text-left py-2 focus:outline-none group"
                            >
                                <span className="text-lg font-medium text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors">{faq.question}</span>
                                {activeAccordion === index ? <Minus size={20} className="text-primary"/> : <Plus size={20} className="text-slate-400"/>}
                            </button>
                            <AnimatePresence>
                                {activeAccordion === index && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="pt-2 pb-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="bg-white dark:bg-white/5 p-10 md:p-16 rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-2xl relative overflow-hidden">
             {/* Map Background Pattern */}
             <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-no-repeat bg-center bg-cover filter invert dark:filter-none"></div>

            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center min-h-[400px]">
                <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
                  <Send size={40} />
                </div>
                <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Message Sent</h3>
                <p className="text-slate-500 text-lg mb-8 max-w-sm">Thank you for reaching out. I'll review your inquiry and get back to you within 24 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 bg-gray-100 dark:bg-white/10 text-slate-900 dark:text-white rounded-full font-bold hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                <div className="group">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full py-4 bg-transparent border-b-2 border-gray-200 dark:border-white/20 focus:border-primary outline-none text-2xl md:text-3xl font-bold text-slate-900 dark:text-white transition-colors placeholder:text-slate-300 dark:placeholder:text-white/20"
                    placeholder="What's your name?"
                  />
                </div>
                
                <div className="group">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full py-4 bg-transparent border-b-2 border-gray-200 dark:border-white/20 focus:border-primary outline-none text-2xl md:text-3xl font-bold text-slate-900 dark:text-white transition-colors placeholder:text-slate-300 dark:placeholder:text-white/20"
                    placeholder="Your email address?"
                  />
                </div>
                
                <div className="group">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full py-4 bg-transparent border-b-2 border-gray-200 dark:border-white/20 focus:border-primary outline-none text-2xl md:text-3xl font-bold text-slate-900 dark:text-white transition-colors resize-none placeholder:text-slate-300 dark:placeholder:text-white/20"
                    placeholder="Tell me about your project..."
                  />
                </div>
                
                <div className="pt-6">
                    <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xl rounded-full hover:scale-[1.02] transition-transform flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl"
                    >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    {!isSubmitting && <Send size={24} />}
                    </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
