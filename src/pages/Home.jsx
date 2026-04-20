import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ServicesPreview from '../components/home/ServicesPreview';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CTABanner from '../components/home/CTABanner';

// ✅ ADDED IMPORTS
import AboutSection from '../components/home/AboutSection';
import WhyChooseSection from '../components/home/WhyChooseSection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ServicesPreview />

      {/* ✅ ADDED SECTIONS */}
      <AboutSection />
      <WhyChooseSection />

      <TestimonialsSection />
      <CTABanner />
    </div>
  );
}