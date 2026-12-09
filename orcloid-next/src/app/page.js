import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomeMotion from '@/components/home/HomeMotion';
import Hero from '@/components/home/Hero';
import Ticker from '@/components/home/Ticker';
import Stats from '@/components/home/Stats';
import About from '@/components/home/About';
import Services from '@/components/home/Services';
import Benefits from '@/components/home/Benefits';
import Industries from '@/components/home/Industries';
import Process from '@/components/home/Process';
import Solutions from '@/components/home/Solutions';
import Models from '@/components/home/Models';
import TechStack from '@/components/home/TechStack';
import WhyChoose from '@/components/home/WhyChoose';
import Faq from '@/components/home/Faq';
import Cta from '@/components/home/Cta';
import Zoom from '@/components/home/Zoom';
import HomeHUD from '@/components/home/HomeHUD';
import './home.css';

export default function Home() {
    return (
        <>
            {/* first-visit intro; hidden by CSS when motion is off or it has already played this session */}
            <div className="o-intro" aria-hidden="true">
                <div className="o-intro-mark">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brand/orcloid-symbol.png" alt="" width="1000" height="1005" />
                </div>
                <div className="o-intro-word">
                    {'orcloid'.split('').map((c, i) => <span key={i}>{c}</span>)}
                </div>
                <div className="o-intro-bar"><i></i></div>
            </div>

            <HomeMotion />
            <HomeHUD />
            <Navbar />
            <main className="o-home">
                <Hero />
                <Ticker />
                <Stats />
                <About />
                <Zoom />
                <Services />
                <Benefits />
                <Industries />
                <Process />
                <Solutions />
                <Models />
                <TechStack />
                <WhyChoose />
                <Faq />
                <Cta />
            </main>
            <Footer />
        </>
    );
}
