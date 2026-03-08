import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook, Github, Linkedin, MessageCircle, ExternalLink, MapPin, Mail, Phone, ChevronRight, Layers, PenTool, Share2, Layout } from 'lucide-react';
import { useSettings } from './context/SettingsContext';
import { Project, Service, Review } from './types';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { settings } = useSettings();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-premium-black/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3 text-2xl font-bold tracking-tighter text-white">
          {settings?.site_logo && (
            <img src={settings.site_logo} alt="Logo" className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
          )}
          <span>{settings?.site_name}</span><span className="text-gold">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-white/70 hover:text-gold transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="px-5 py-2 bg-gold text-premium-black text-sm font-bold rounded-full hover:scale-105 transition-transform gold-glow">
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-premium-navy border-b border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-white/70 hover:text-gold"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { settings } = useSettings();
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-premium-blue/10 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6">
            Graphic Designer & Visual Artist
          </span>
          <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-6">
            {settings?.site_name}
          </h1>
          <p className="text-xl text-white/60 mb-10 max-w-lg">
            {settings?.tagline}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-4 bg-gold text-premium-black font-bold rounded-full hover:scale-105 transition-transform gold-glow">
              View Projects
            </a>
            <div className="flex items-center gap-4 ml-4">
              {[
                { icon: <Instagram size={20} />, href: settings?.instagram },
                { icon: <Facebook size={20} />, href: settings?.facebook },
                { icon: <MessageCircle size={20} />, href: `https://wa.me/${settings?.whatsapp}` },
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-premium-black transition-all">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden border-2 border-gold/20 relative z-10">
            <img src={settings?.profile_image} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-premium-blue/20 blur-3xl rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const { settings } = useSettings();
  return (
    <section id="about" className="py-24 bg-premium-navy/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8">About Me<span className="text-gold">.</span></h2>
            <div className="space-y-6 text-lg text-white/70">
              <p>{settings?.bio}</p>
              <p className="font-bangla">আমি একজন গ্রাফিক ডিজাইনার হিসেবে কাজ করছি এবং আমার লক্ষ্য হলো আপনার ব্র্যান্ডকে একটি অনন্য রূপ দেওয়া।</p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-gold font-bold text-2xl mb-1">5+</h4>
                <p className="text-sm text-white/50 uppercase tracking-widest">Years Experience</p>
              </div>
              <div>
                <h4 className="text-gold font-bold text-2xl mb-1">200+</h4>
                <p className="text-sm text-white/50 uppercase tracking-widest">Projects Done</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {['Branding', 'Typography', 'Illustration', 'UI/UX', 'Print Design', 'Motion'].map((skill, i) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 glass-card rounded-2xl text-center"
              >
                <p className="font-bold">{skill}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = ({ activeFilter, onFilterChange }: { activeFilter: string, onFilterChange: (cat: string) => void }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    fetch('/api/projects').then(res => res.json()).then(setProjects);
  }, []);

  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category))) as string[]];
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase().includes(activeFilter.toLowerCase()) || activeFilter.toLowerCase().includes(p.category.toLowerCase()));

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <h2 className="text-4xl font-bold mb-4">Selected Works<span className="text-gold">.</span></h2>
            <p className="text-white/50">A collection of my recent design projects.</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => onFilterChange(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeFilter === cat ? 'bg-gold text-premium-black' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-premium-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-gold text-xs font-bold uppercase tracking-widest mb-2">{project.category}</span>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <button className="flex items-center gap-2 text-sm font-bold text-white group/btn">
                  View Project <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-premium-black/95 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-4xl w-full bg-premium-navy rounded-3xl overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="grid md:grid-cols-2">
                <div className="aspect-square md:aspect-auto">
                  <img src={selectedProject.imageUrl} alt={selectedProject.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="p-10 flex flex-col justify-center">
                  <button onClick={() => setSelectedProject(null)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors">
                    <X />
                  </button>
                  <span className="text-gold text-xs font-bold uppercase tracking-widest mb-4">{selectedProject.category}</span>
                  <h3 className="text-4xl font-bold mb-6">{selectedProject.title}</h3>
                  <p className="text-white/60 mb-8 leading-relaxed">{selectedProject.description}</p>
                  {selectedProject.link && (
                    <a href={selectedProject.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-premium-black font-bold rounded-full w-fit gold-glow">
                      Visit Project <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Services = ({ onServiceClick }: { onServiceClick: (cat: string) => void }) => {
  const [services, setServices] = useState<Service[]>([]);
  
  useEffect(() => {
    fetch('/api/services').then(res => res.json()).then(setServices);
  }, []);

  const IconMap: any = { PenTool, Layers, Share2, Layout };

  return (
    <section id="services" className="py-24 bg-premium-navy/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Services<span className="text-gold">.</span></h2>
          <p className="text-white/50">Specialized design solutions for your brand.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = IconMap[service.icon] || PenTool;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => onServiceClick(service.title)}
                className="p-8 glass-card rounded-3xl hover:border-gold/50 transition-all group cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{service.description}</p>
                <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  View Projects <ChevronRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetch('/api/reviews').then(res => res.json()).then(setReviews);
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="py-24 bg-premium-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Client Stories<span className="text-gold">.</span></h2>
          <p className="text-white/50">What people say about working with me.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
              className="glass-card p-12 rounded-[3rem] text-center relative"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gold rounded-full flex items-center justify-center text-premium-black font-serif text-4xl italic">
                "
              </div>
              <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-10 italic text-white/90">
                {reviews[activeIndex].content}
              </p>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-gold/30">
                  <img 
                    src={reviews[activeIndex].avatarUrl || `https://picsum.photos/seed/${reviews[activeIndex].clientName}/100/100`} 
                    alt={reviews[activeIndex].clientName} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-xl font-bold">{reviews[activeIndex].clientName}</h4>
                <p className="text-gold text-sm uppercase tracking-widest font-medium">{reviews[activeIndex].clientRole}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-10">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-gold w-8' : 'bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { settings } = useSettings();
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8">Let's Connect<span className="text-gold">.</span></h2>
            <p className="text-white/60 mb-12 max-w-md">Have a project in mind? Let's build something amazing together.</p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-gold">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Email Me</p>
                  <p className="font-bold">{settings?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-gold">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Location</p>
                  <p className="font-bold">{settings?.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-gold">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-1">WhatsApp</p>
                  <p className="font-bold">{settings?.whatsapp}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              {[
                { icon: <Instagram />, href: settings?.instagram },
                { icon: <Facebook />, href: settings?.facebook },
                { icon: <Linkedin />, href: '#' },
                { icon: <Github />, href: '#' },
              ].map((social, i) => (
                <a key={i} href={social.href} className="p-4 bg-white/5 rounded-2xl hover:bg-gold hover:text-premium-black transition-all">
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-3xl"
          >
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Message</label>
                <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none transition-colors" placeholder="Tell me about your project..." />
              </div>
              <button className="w-full py-4 bg-gold text-premium-black font-bold rounded-xl hover:scale-[1.02] transition-transform gold-glow">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const { settings } = useSettings();
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-white/40 text-sm">© {new Date().getFullYear()} {settings?.site_name}. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#home" className="text-sm text-white/40 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#home" className="text-sm text-white/40 hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export const Portfolio = () => {
  const [projectFilter, setProjectFilter] = useState('All');

  const handleServiceClick = (category: string) => {
    setProjectFilter(category);
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-premium-black">
      <Navbar />
      <Hero />
      <About />
      <Projects activeFilter={projectFilter} onFilterChange={setProjectFilter} />
      <Services onServiceClick={handleServiceClick} />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
};
