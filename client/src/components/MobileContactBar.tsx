import { Button } from '@/components/ui/button';
import { CalendarCheck, Phone } from 'lucide-react';
import { useSectionNavigation } from '@/hooks/use-section-navigation';

export default function MobileContactBar() {
  const goToSection = useSectionNavigation();

  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 backdrop-blur-sm px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      role="navigation"
      aria-label="Quick contact"
    >
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" asChild>
          <a href="tel:570-441-9444" aria-label="Call Orion Aerial Media at 570-441-9444">
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </Button>
        <Button onClick={() => goToSection('contact')} aria-label="Check availability and request a quote">
          <CalendarCheck className="w-4 h-4" />
          Check Availability
        </Button>
      </div>
    </div>
  );
}