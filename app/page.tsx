import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ServicesSection } from '@/components/ServicesSection';
import { WhyChooseUsSection } from '@/components/WhyChooseUsSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { CEOSection } from '@/components/CEOSection';
import { TimelineSection } from '@/components/TimelineSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export default function Page() {
  return (
    <main className="w-full bg-background text-foreground overflow-hidden">
      <Header />
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CEOSection />
      <TimelineSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}

