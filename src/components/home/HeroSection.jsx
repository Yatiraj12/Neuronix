import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import NeuralNetwork3D from '../three/NeuralNetwork3D';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* 3D Background */}
      <NeuralNetwork3D />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-[1]" />
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-background/80 to-transparent z-[1]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs text-muted-foreground mb-8"
          >
            <Sparkles size={14} className="text-primary" />
            Smart Tech Solutions
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold font-heading leading-tight tracking-tight"
          >
            Empowering Businesses with{' '}
            <span className="text-primary text-glow">Smart IT Solutions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-base sm:text-lg text-muted-foreground mt-6 max-w-xl leading-relaxed"
          >
            Custom Software Development, Website Development & Digital Marketing Services Designed to Help Your Business Grow Faster
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-10"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground font-semibold rounded-xl glow-red hover:scale-105 transition-transform duration-300 btn-ripple text-sm"
            >
              Get Free Consultation <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 glass-card text-foreground font-semibold rounded-xl hover:border-primary/30 transition-all duration-300 text-sm"
            >
              Request a Quote
            </Link>
          </motion.div>

          {/* Trust Line */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="text-xs text-muted-foreground mt-6"
          >
            Reliable | Scalable | Cost-Effective Technology Solutions for Modern Businesses
          </motion.p>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="flex items-center gap-8 mt-16 pt-8 border-t border-white/5"
          >
            {[
              { value: '200+', label: 'Projects Done' },
              { value: '50+', label: 'Happy Clients' },
              { value: '8+', label: 'Years Experience' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold font-heading text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}