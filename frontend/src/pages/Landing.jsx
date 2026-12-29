import Navbar from '../components/landing/Navbar.jsx';
import Hero from '../components/landing/Hero.jsx';
import Features from '../components/landing/Features.jsx';
import HowItWorks from '../components/landing/HowItWorks.jsx';
import BeforeAfter from '../components/landing/BeforeAfter.jsx';
import FAQ from '../components/landing/FAQ.jsx';
import CTA from '../components/landing/CTA.jsx';
import Footer from '../components/landing/Footer.jsx';

export default function Landing() {
  return (
    <div className="relative">
      {/* Floating blurred gradient orbs behind everything */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] animate-float rounded-full bg-brand-600/25 blur-[120px]" />
        <div className="absolute -right-32 top-1/3 h-[28rem] w-[28rem] animate-float rounded-full bg-accent/15 blur-[120px] [animation-delay:-3s]" />
        <div className="absolute -bottom-40 left-1/3 h-[26rem] w-[26rem] animate-float rounded-full bg-aqua/10 blur-[120px] [animation-delay:-6s]" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <BeforeAfter />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
