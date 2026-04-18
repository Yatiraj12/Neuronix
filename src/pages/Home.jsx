import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ServicesPreview from '../components/home/ServicesPreview';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CTABanner from '../components/home/CTABanner';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ServicesPreview />
      <TestimonialsSection />
      <CTABanner />
    </div>
  );
}