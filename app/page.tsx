import AgentSuite from '@/components/AgentSuite';
import Benchmark from '@/components/Benchmark';
import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import Manifesto from '@/components/Manifesto';
import Research from '@/components/Research';
import Security from '@/components/Security';
import Solutions from '@/components/Solutions';
import Ticker from '@/components/Ticker';
import Training from '@/components/Training';
import WhyVertical from '@/components/WhyVertical';

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Ticker />
      <WhyVertical />
      <AgentSuite />
      <Manifesto />
      <Training />
      <Benchmark />
      <Security />
      <Solutions />
      <Research />
      <Contact />
    </main>
  );
}
