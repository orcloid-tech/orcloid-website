import ParticleCanvas from '@/components/ParticleCanvas';
import MouseGlow from '@/components/MouseGlow';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatsBar from '@/components/StatsBar';
import TrustedSection from '@/components/TrustedSection';
import Services from '@/components/Services';
import CtaBanner from '@/components/CtaBanner';
import Benefits from '@/components/Benefits';
import IndustriesMarquee from '@/components/IndustriesMarquee';
import Process from '@/components/Process';
import AISolutions from '@/components/AISolutions';
import AIModels from '@/components/AIModels';
import TechStack from '@/components/TechStack';
import WhyChoose from '@/components/WhyChoose';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

export default function Home() {
  return (
    <>
      <MouseGlow />
      <ParticleCanvas />
      <ScrollReveal />
      <Navbar />
      <Hero />
      <StatsBar />
      <TrustedSection />
      <Services />
      <Benefits />
      <IndustriesMarquee />
      <Process />
      <AISolutions />
      <AIModels />
      <TechStack />
      <WhyChoose />
      <Faq />
      <CtaBanner />
      <Footer />
    </>
  );
}
