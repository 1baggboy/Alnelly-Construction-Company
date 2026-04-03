import React from 'react';
import { Hero, ServicesPreview, WhyChooseUs, ProjectsPreview, TestimonialsPreview, CTASection } from '@/src/components/sections/HomeSections';

const Home = () => {
  return (
    <main>
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <ProjectsPreview />
      <TestimonialsPreview />
      <CTASection />
    </main>
  );
};

export default Home;
