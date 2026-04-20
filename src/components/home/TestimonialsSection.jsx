import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import SectionReveal from '../ui-custom/SectionReveal';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Founder, EduGrowth',
    content: 'Neuronics Technologies delivered exactly what our business needed. Their team clearly understood our requirements and implemented a scalable solution within the timeline.',
    rating: 5,
  },
  {
    name: 'Anjali Verma',
    role: 'Director, HealthPlus',
    content: 'Working with Neuronics Technologies was a great experience. Their expertise in website development and automation helped us improve our operations significantly.',
    rating: 5,
  },
  {
    name: 'Vikram Patel',
    role: 'CEO, RetailBoost',
    content: 'The digital marketing strategies provided by Neuronics Technologies helped us increase our online visibility and generate consistent leads for our business.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs text-primary font-semibold uppercase tracking-widest">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mt-4">
              What Our <span className="text-primary">Clients</span> Say
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-card rounded-2xl p-6 lg:p-8 relative"
            >
              <Quote size={28} className="text-primary/20 absolute top-6 right-6" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                "{t.content}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm font-heading">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}