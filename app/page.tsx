import FAQsThree from '@/components/faqs-3';
import Features from '@/components/features-3';
import Footer from '@/components/footer';
import HeroSection from '@/components/hero-section';
import Integrations from '@/components/integrations-7';
import Stats from '@/components/stats';
import TeamSection from '@/components/team';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Features />
      <Integrations />
      <Stats />
      <TeamSection />
      <FAQsThree />
      <Footer />
    </div>
  );
}
