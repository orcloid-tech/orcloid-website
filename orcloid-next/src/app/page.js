import ParticleCanvas from '@/components/ParticleCanvas';
import MouseGlow from '@/components/MouseGlow';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BannerFeatures from '@/components/BannerFeatures';
import StatsBar from '@/components/StatsBar';
import TrustedSection from '@/components/TrustedSection';
import Services from '@/components/Services';
import CtaBanner from '@/components/CtaBanner';
import Benefits from '@/components/Benefits';
import IndustriesMarquee from '@/components/IndustriesMarquee';
import Process from '@/components/Process';
import TechStack from '@/components/TechStack';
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
      <BannerFeatures />
      <StatsBar />
      <TrustedSection />
      <Services />
      <CtaBanner />
      <Benefits />
      <IndustriesMarquee />
      <Process />
      <TechStack />
      <Faq />
      <Footer />
    </>
  );
}
