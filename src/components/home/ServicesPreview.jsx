import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Brain, Cloud, Smartphone, Workflow, ArrowRight } from 'lucide-react';
import ServiceCard from '../cards/ServiceCard';
import SectionReveal from '../ui-custom/SectionReveal';

const services = [
  { icon: Globe, title: 'Web Development', description: 'Modern, responsive web applications built with cutting-edge technologies for maximum performance and user experience.' },
  { icon: Brain, title: 'AI Solutions', description: 'Intelligent systems powered by machine learning and deep learning to automate decisions and unlock insights.' },
  { icon: Cloud, title: 'Cloud Services', description: 'Scalable cloud infrastructure and migration services to ensure your business runs efficiently at any scale.' },
  { icon: Smartphone, title: 'App Development', description: 'Native and cross-platform mobile apps that deliver seamless experiences across all devices.' },
  { icon: Workflow, title: 'Automation', description: 'End-to-end business process automation to reduce costs, eliminate errors, and boost productivity.' },
];

export default function ServicesPreview() {
  return (
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 gradient-red-subtle opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs text-primary font-semibold uppercase tracking-widest">What We Do</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mt-4">
              Our <span className="text-primary">Services</span>
            </h2>
            <p className="text-muted-foreground mt-4 text-base">
              From concept to deployment, we deliver end-to-end technology solutions tailored to your business needs.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} index={i} />
          ))}
        </div>

        <SectionReveal className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all duration-300"
          >
            Explore All Services <ArrowRight size={16} />
          </Link>
        </SectionReveal>
      </div>
    </section>
  );
}