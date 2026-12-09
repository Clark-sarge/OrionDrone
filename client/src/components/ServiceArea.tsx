import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Navigation, HelpCircle } from 'lucide-react';
import { useSectionNavigation } from '@/hooks/use-section-navigation';

export default function ServiceArea() {
  const goToSection = useSectionNavigation();

  return (
    <section id="service-area" aria-label="Service Area" className="py-16 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Serving Williamsport and Nearby Communities
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Orion Aerial Media is based near Williamsport, PA, with shoots available across Lycoming County and nearby
            North-Central Pennsylvania. Travel and scheduling are confirmed in the written quote.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <MapPin className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Williamsport & Lycoming County</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Williamsport, South Williamsport, Montoursville, Muncy, Jersey Shore, and nearby communities.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <Navigation className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Nearby North-Central PA</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Surrounding communities are considered by project. Share the site address for airspace, travel, and
                scheduling details.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <HelpCircle className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Not sure about your location?</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Send the property or project location and the views you need. You will receive a clear scope before
                booking.
              </p>
              <Button variant="outline" size="sm" onClick={() => goToSection('contact')}>
                Check Availability
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}