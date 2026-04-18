import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
// ❌ REMOVED base44 import
import SectionReveal from '../components/ui-custom/SectionReveal';
import { toast } from 'sonner';

const contactInfo = [
  { icon: Mail, label: 'Email Us', value: 'hello@neuronix.tech', href: 'mailto:hello@neuronix.tech' },
  { icon: Phone, label: 'Call Us', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  { icon: MapPin, label: 'Visit Us', value: '123 Innovation Drive, San Francisco, CA 94102', href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    // ✅ TEMPORARY LOGIC (REPLACED BASE44)
    setTimeout(() => {
      console.log("Form Data:", form);
      setLoading(false);
      setSubmitted(true);
      toast.success('Message sent successfully!');
    }, 1000);
  };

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
            Contact Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mt-4"
          >
            Let's <span className="text-primary">Connect</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mt-6 max-w-2xl mx-auto text-base"
          >
            Have a project in mind? We'd love to hear about it. Send us a message and we'll get back to you within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {contactInfo.map((info, i) => (
              <SectionReveal key={info.label} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-6 text-center h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <info.icon size={22} className="text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold font-heading mb-1">{info.label}</h3>
                  {info.href ? (
                    <a href={info.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground">{info.value}</p>
                  )}
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <SectionReveal>
              <div className="glass-card rounded-2xl p-8 lg:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={32} className="text-primary" />
                    </div>
                    <h3 className="text-xl font-bold font-heading mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground text-sm">Thank you for reaching out. We'll get back to you soon.</p>
                    <Button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                      variant="ghost"
                      className="mt-6 text-primary"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="text-xl font-bold font-heading mb-6">Send Us a Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="text-sm text-muted-foreground mb-1.5 block">Your Name</label>
                        <Input
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="John Doe"
                          className="bg-secondary/50 border-white/5 focus:border-primary/30 h-12"
                        />
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-1.5 block">Email Address</label>
                        <Input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="john@example.com"
                          className="bg-secondary/50 border-white/5 focus:border-primary/30 h-12"
                        />
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-1.5 block">Your Message</label>
                        <Textarea
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell us about your project..."
                          rows={5}
                          className="bg-secondary/50 border-white/5 focus:border-primary/30 resize-none"
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-primary-foreground h-12 text-sm font-semibold glow-red-sm hover:scale-[1.02] transition-transform duration-300"
                      >
                        {loading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>Send Message <Send size={16} className="ml-2" /></>
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </SectionReveal>

            {/* Map */}
            <SectionReveal delay={0.15}>
              <div className="glass-card rounded-2xl overflow-hidden h-full min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555098464!2d-122.50764017939087!3d37.75781499602439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan+Francisco%2C+CA!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)' }}
                  loading="lazy"
                  title="Neuronix Location"
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}