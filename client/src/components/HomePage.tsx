import { useState } from 'react';
import Hero from './Hero';
import Services from './Services';
import Portfolio from './Portfolio';
import About from './About';
import Contact from './Contact';

export default function HomePage() {
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToContact = (serviceType?: string) => {
    if (serviceType) {
      setPreselectedService(serviceType);
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen">
      <Hero onBookSession={() => scrollToContact()} />
      <Services onSelectPackage={scrollToContact} />
      <Portfolio />
      <About />
      <Contact preselectedService={preselectedService} onServiceSelected={() => setPreselectedService('')} />
    </div>
  );
}