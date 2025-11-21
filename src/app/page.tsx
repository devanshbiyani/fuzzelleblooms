import { Metadata } from 'next';
import { services, locations } from '@/lib/constants';
import Hero from '@/components/Hero';
import ServicesOverview from '@/components/ServicesOverview';
import LocationHighlights from '@/components/LocationHighlights';
import Testimonials from '@/components/Testimonials';
import ContactPreview from '@/components/ContactPreview';
import Features from '@/components/Features';

export const metadata: Metadata = {
  title: 'Fuzzelle Blooms - Premium Handcrafted Florals in Delhi',
  description: 'Discover beautiful handcrafted floral arrangements for gifts and place decorations in Delhi. Expert florists creating bespoke bouquets and venue transformations.',
};

export const revalidate = 3600; // ISR: revalidate every hour

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <ServicesOverview services={services} />
      <Features />
      <LocationHighlights locations={locations} />
      <Testimonials />
      <ContactPreview />
    </main>
  );
}
