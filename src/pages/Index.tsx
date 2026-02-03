import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import NarrativeSection from '@/components/NarrativeSection';
import CodeExamplesSection from '@/components/CodeExamplesSection';
import FeaturesSection from '@/components/FeaturesSection';
import EditorMockup from '@/components/EditorMockup';
import PerformanceSection from '@/components/PerformanceSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <NarrativeSection />
        <CodeExamplesSection />
        <FeaturesSection />
        <EditorMockup />
        <PerformanceSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
