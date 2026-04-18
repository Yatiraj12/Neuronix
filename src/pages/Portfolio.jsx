import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ArrowRight } from 'lucide-react';
import PortfolioCard from '../components/cards/PortfolioCard';
import SectionReveal from '../components/ui-custom/SectionReveal';

const categories = ['All', 'Web', 'AI', 'Apps', 'Cloud', 'Automation'];

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'Web',
    image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/d4a7cf889_generated_913e46f3.png',
    description: 'A full-stack e-commerce platform with real-time analytics, inventory management, and seamless checkout experience.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    results: '300% increase in online sales within 6 months.',
  },
  {
    title: 'Neural Analytics Engine',
    category: 'AI',
    image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/56dc3452c_generated_10e7d4aa.png',
    description: 'An AI-powered analytics platform that predicts market trends and customer behavior using deep learning models.',
    tech: ['Python', 'TensorFlow', 'FastAPI', 'React'],
    results: '40% improvement in prediction accuracy for clients.',
  },
  {
    title: 'HealthTrack Pro',
    category: 'Apps',
    image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/aeabcfd82_generated_10238889.png',
    description: 'A cross-platform health monitoring app with real-time data sync, wearable integration, and AI-based health insights.',
    tech: ['React Native', 'Firebase', 'TensorFlow Lite'],
    results: '100K+ downloads in the first quarter.',
  },
  {
    title: 'CloudScale Infrastructure',
    category: 'Cloud',
    image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/0265c71f8_generated_6e51f0f8.png',
    description: 'Enterprise-grade cloud migration and infrastructure optimization for a Fortune 500 company.',
    tech: ['AWS', 'Terraform', 'Kubernetes', 'Docker'],
    results: '60% reduction in infrastructure costs.',
  },
  {
    title: 'SmartFlow Automation',
    category: 'Automation',
    image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/8bc664bc5_generated_0804a695.png',
    description: 'End-to-end business process automation suite that replaced 15+ manual workflows with intelligent automation.',
    tech: ['Python', 'Selenium', 'Apache Airflow'],
    results: '500+ hours saved per month in manual processes.',
  },
  {
    title: 'DataViz Dashboard',
    category: 'Web',
    image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/ceaa844e4_generated_d0ab8de3.png',
    description: 'An interactive real-time data visualization dashboard for monitoring business KPIs across departments.',
    tech: ['React', 'D3.js', 'WebSockets', 'PostgreSQL'],
    results: 'Real-time insights for 200+ team members.',
  },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-28 relative">
        <div className="absolute inset-0 gradient-red-subtle opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-primary font-semibold uppercase tracking-widest"
          >
            Our Work
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mt-4"
          >
            Featured <span className="text-primary">Projects</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mt-6 max-w-2xl mx-auto text-base"
          >
            Explore our portfolio of innovative solutions that have helped businesses transform and grow.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-primary text-primary-foreground glow-red-sm'
                    : 'glass-card text-muted-foreground hover:text-foreground hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-8 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <PortfolioCard
                    {...project}
                    index={i}
                    onClick={() => setSelectedProject(project)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            >
              <div className="relative h-64 overflow-hidden rounded-t-2xl">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-foreground hover:text-primary transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-8">
                <span className="text-xs text-primary font-semibold uppercase tracking-widest">
                  {selectedProject.category}
                </span>
                <h2 className="text-2xl font-bold font-heading mt-2 mb-4">{selectedProject.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{selectedProject.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold font-heading mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full glass-card text-xs text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="glass-card rounded-xl p-4">
                  <h4 className="text-sm font-semibold font-heading mb-2 text-primary">Results</h4>
                  <p className="text-sm text-muted-foreground">{selectedProject.results}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}