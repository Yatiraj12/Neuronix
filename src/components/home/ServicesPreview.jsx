import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Brain, Cloud, Smartphone, Workflow, ArrowRight } from 'lucide-react';
import ServiceCard from '../cards/ServiceCard';
import SectionReveal from '../ui-custom/SectionReveal';

const services = [
  { 
    icon: Brain, 
    title: 'Custom Software Development', 
    description: 'Smart, scalable software solutions designed to automate operations, improve efficiency, and support business growth.' 
  },
  { 
    icon: Globe, 
    title: 'Website Development', 
    description: 'Professional, responsive, and SEO-ready websites built to convert visitors into customers and strengthen your online presence.' 
  },
  { 
    icon: Workflow, 
    title: 'Digital Marketing Services', 
    description: 'Performance-driven marketing strategies to increase visibility, generate leads, and boost your business revenue.' 
  },
  { 
    icon: Cloud, 
    title: 'Business IT Solutions', 
    description: 'Technology consulting and automation systems designed to streamline workflows and enhance productivity.' 
  },
  { 
    icon: Smartphone, 
    title: 'Mobile App Development', 
    description: 'High-quality mobile applications for Android and iOS that deliver seamless user experiences across all devices.' 
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 gradient-red-subtle opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs text-primary font-semibold uppercase tracking-widest">Our Core Services</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mt-4">
              Our <span className="text-primary">Services</span>
            </h2>
            <p className="text-muted-foreground mt-4 text-base">
              We provide end-to-end digital solutions tailored to your business needs.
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