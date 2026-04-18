import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Lightbulb, Award } from 'lucide-react';
import SectionReveal from '../components/ui-custom/SectionReveal';
import AnimatedCounter from '../components/ui-custom/AnimatedCounter';
import TeamCard from '../components/cards/TeamCard';

const team = [
  { name: 'Alex Rivera', role: 'CEO & Founder', image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/25fe6e3c6_generated_968e7cb7.png' },
  { name: 'Priya Sharma', role: 'CTO', image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/e78e312a6_generated_4ae82a6b.png' },
  { name: 'James Wilson', role: 'Lead Developer', image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/63994ef62_generated_a86d4ab2.png' },
  { name: 'Sophia Lin', role: 'Head of Design', image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/5c2df4815_generated_e4098103.png' },
];

const values = [
  { icon: Lightbulb, title: 'Innovation', description: 'We push boundaries and embrace emerging technologies to deliver cutting-edge solutions.' },
  { icon: Target, title: 'Precision', description: 'Every line of code is crafted with meticulous attention to detail and quality.' },
  { icon: Eye, title: 'Vision', description: 'We see beyond the immediate to build solutions that scale and evolve with your business.' },
  { icon: Award, title: 'Excellence', description: 'We hold ourselves to the highest standards in every project we undertake.' },
];

export default function About() {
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
            About Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mt-4"
          >
            Building the <span className="text-primary">Future</span> of Tech
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mt-6 max-w-2xl mx-auto text-base leading-relaxed"
          >
            Neuronix Technologies was founded with a single mission — to make intelligent technology accessible to businesses of all sizes. We combine deep technical expertise with creative thinking to deliver solutions that matter.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SectionReveal>
              <div className="glass-card rounded-2xl p-8 lg:p-10 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Eye size={22} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the global leader in intelligent technology solutions, empowering businesses to thrive in an AI-driven world. We envision a future where every company, regardless of size, has access to world-class technology.
                </p>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <div className="glass-card rounded-2xl p-8 lg:p-10 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Target size={22} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver innovative, scalable, and impactful technology solutions that transform how businesses operate. We are committed to excellence, transparency, and building long-term partnerships with our clients.
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 relative">
        <div className="absolute inset-0 gradient-red-subtle opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <span className="text-xs text-primary font-semibold uppercase tracking-widest">Our Values</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading mt-4">What Drives Us</h2>
          </SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <SectionReveal key={v.title} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-6 text-center h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <v.icon size={22} className="text-primary" />
                  </div>
                  <h3 className="text-base font-semibold font-heading mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.description}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Counters */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-10 lg:p-16">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <AnimatedCounter end={200} suffix="+" label="Projects Completed" />
              <AnimatedCounter end={50} suffix="+" label="Happy Clients" />
              <AnimatedCounter end={8} suffix="+" label="Years Experience" />
              <AnimatedCounter end={30} suffix="+" label="Team Members" />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <span className="text-xs text-primary font-semibold uppercase tracking-widest">Our Team</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading mt-4">
              Meet the <span className="text-primary">Minds</span> Behind Neuronix
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <TeamCard key={member.name} {...member} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}