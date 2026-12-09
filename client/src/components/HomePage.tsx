import { useCallback, useEffect, useState } from 'react';
import Hero from './Hero';
import Services from './Services';
import Portfolio from './Portfolio';
import About from './About';
import ServiceArea from './ServiceArea';
import FaqSection from './FaqSection';
import Contact from './Contact';
import Seo from './Seo';
import { scrollToSection } from '@/hooks/use-section-navigation';
import { isServiceType } from '@/data/packages';

const homeFaqs = [
  {
    question: 'Where does Orion Aerial Media provide drone photography?',
    answer:
      'Orion Aerial Media is based near Williamsport, PA, and serves Lycoming County and nearby North-Central Pennsylvania. Travel outside the immediate area is confirmed in the written quote.',
  },
  {
    question: 'How do I schedule a shoot?',
    answer:
      'Start with the quote form and include the property address, preferred timing, and the views you need. Shoots are by appointment, and quote requests are answered within one business day. Airspace, weather, and site conditions are checked before confirming.',
  },
  {
    question: 'What is included in standard delivery?',
    answer:
      'Packages include the edited photos or video listed in the selected scope, in the file formats described in the written quote. Standard delivery is 24–48 hours for the Real Estate and Construction packages. Commercial timing is confirmed in the quote.',
  },
  {
    question: 'Are raw files or unlimited revisions included?',
    answer:
      'No. Raw/unedited files and additional revisions are not included unless the written quote specifically lists them. The quote also confirms usage, travel, scheduling, and weather rescheduling.',
  },
  {
    question: 'What do FAA Part 107 and aerial documentation cover?',
    answer:
      'Clark Sarge holds an FAA Part 107 remote pilot certificate. Flights are planned around applicable FAA requirements, airspace, and safe operating conditions. Aerial imagery documents visible conditions only and does not replace hands-on or code inspection, engineering assessment, or licensed surveying.',
  },
];

export default function HomePage() {
  const [preselectedService, setPreselectedService] = useState('');

  const scrollToContact = useCallback((serviceType?: string) => {
    if (serviceType && isServiceType(serviceType)) {
      setPreselectedService(serviceType);
    }
    scrollToSection('contact');
  }, []);

  const clearPreselectedService = useCallback(() => setPreselectedService(''), []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get('service');
    const validService = service && isServiceType(service) ? service : '';
    if (validService) {
      setPreselectedService(validService);
    }

    const hash = window.location.hash.replace(/^#/, '');
    const target = hash || (validService ? 'contact' : '');
    if (!target) return;

    const timer = window.setTimeout(() => scrollToSection(target), 75);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      <Seo
        title="Orion Aerial Media | Drone Photography in Williamsport, PA"
        description="Aerial real estate, construction, and commercial drone photography near Williamsport and Lycoming County, PA. FAA Part 107 remote pilot with 24–48-hour standard delivery on photo packages."
        path="/"
      />
      <Hero onBookSession={() => scrollToContact()} />
      <Services onSelectPackage={scrollToContact} />
      <Portfolio />
      <About />
      <ServiceArea />
      <FaqSection
        faqs={homeFaqs}
        description="Quick answers about service area, scheduling, delivery, and aerial documentation."
      />
      <Contact preselectedService={preselectedService} onServiceSelected={clearPreselectedService} />
    </div>
  );
}