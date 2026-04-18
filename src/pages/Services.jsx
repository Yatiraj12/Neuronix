import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Brain, Cloud, Smartphone, Workflow, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/cards/ServiceCard';
import SectionReveal from '../components/ui-custom/SectionReveal';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'We create stunning, high-performance websites and web applications using modern frameworks like React, Next.js, and Vue. From landing pages to complex SaaS platforms.',
    features: ['Responsive Design', 'SEO Optimized', 'Fast Load Times', 'Custom CMS'],
  },
  {
    icon: Brain,
    title: 'AI Solutions',
    description: 'Harness the power of artificial intelligence with custom ML models, natural language processing, computer vision, and predictive analytics tailored to your business.',
    features: ['Machine Learning', 'NLP & Chatbots', 'Predictive Analytics', 'Computer Vision'],
  },
  {
    icon: Cloud,
    title: 'Cloud Services',
    description: 'Seamless cloud migration, architecture design, and management across AWS, Azure, and GCP. We ensure your infrastructure is secure, scalable, and cost-effective.',
    features: ['Cloud Migration', 'DevOps & CI/CD', 'Scalable Architecture', 'Cost Optimization'],
  },
  {
    icon: Smartphone,
    title: 'App Development',
    description: 'Native iOS and Android apps, plus cross-platform solutions with React Native and Flutter. Beautiful interfaces with rock-solid backend infrastructure.',
    features: ['iOS & Android', 'Cross-Platform', 'UI/UX Design', 'API Integration'],
  },
  {
    icon: Workflow,
    title: 'Automation',
    description: 'Streamline your business with intelligent automation solutions. From RPA to workflow automation, we help you eliminate manual tasks and boost productivity.',
    features: ['RPA Solutions', 'Workflow Automation', 'Data Pipelines', 'Process Optimization'],
  },

  // ✅ ADDED DIGITAL MARKETING (ONLY CHANGE)
  {
    icon: Globe,
    title: 'Digital Marketing',
    description: 'Grow your online presence with data-driven digital marketing strategies. We help you attract, engage, and convert your audience through modern marketing techniques.',
    features: ['SEO Optimization', 'Social Media Marketing', 'PPC Campaigns', 'Content Marketing'],
  },
];

export default function Services() {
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
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mt-4"
          >
            Solutions That <span className="text-primary">Scale</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mt-6 max-w-2xl mx-auto text-base"
          >
            End-to-end technology services designed to accelerate your digital transformation and drive measurable business outcomes.
          </motion.p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {services.map((service, i) => (
            <SectionReveal key={service.title}>
              <div className="glass-card rounded-2xl p-8 lg:p-10 flex flex-col lg:flex-row gap-8 items-start">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <service.icon size={26} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl lg:text-2xl font-bold font-heading mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-5">{service.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {service.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle size={14} className="text-primary shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">
              Ready to Get <span className="text-primary">Started</span>?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Let's discuss your project and find the perfect solution for your business needs.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl glow-red hover:scale-105 transition-transform duration-300 text-sm"
            >
              Get a Free Consultation <ArrowRight size={16} />
            </Link>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}