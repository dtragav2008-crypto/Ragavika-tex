import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import AboutSnippet from '@/components/home/AboutSnippet';
import ServicesPreview from '@/components/home/ServicesPreview';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CtaBanner from '@/components/home/CtaBanner';

export const metadata = {
  title: 'Ragavika Textiles – Premium Yarn Dyeing & Textile Processing',
  description: 'Precision yarn dyeing and textile processing excellence. Request custom dyeing services with expert color matching.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSnippet />
      <ServicesPreview />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
