import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Award, Clock, Shield, MapPin, Camera } from 'lucide-react';
import Part107Badge from '@/components/Part107Badge';

export default function About() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const credentials = [
    'FAA Part 107 Remote Pilot Certificate',
    'Real estate and construction aerial media',
    'High-resolution stills and 4K video',
  ];

  const services = [
    'Real Estate Aerial Photography',
    'Construction Progress Documentation',
    'Commercial Property Marketing',
    '4K Video & High-Resolution Stills',
    '24–48-Hour Standard Delivery',
    'Professional Editing & Color Correction',
  ];

  return (
    <section id="about" aria-label="About Our Drone Photography Company" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About Orion Aerial Media
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Owner-operated aerial photography and video for real estate and construction near Williamsport and
            North-Central Pennsylvania.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Supportable business facts */}
          <div>
            <Card className="mb-6">
              <CardContent className="p-6">
                <Badge variant="secondary" className="mb-4">
                  Owner-Operated
                </Badge>
                <h3 className="text-2xl font-bold text-foreground">Clark Sarge</h3>
                <p className="text-muted-foreground mb-6">FAA Part 107 remote pilot</p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3" data-testid="fact-location">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Based near Williamsport, PA</p>
                      <p className="text-sm text-muted-foreground">
                        Serving Lycoming County and nearby North-Central Pennsylvania
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3" data-testid="fact-focus">
                    <Camera className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Real estate and construction focus</p>
                      <p className="text-sm text-muted-foreground">
                        Aerial stills and short video for property marketing and visible progress records
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3" data-testid="fact-delivery">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">24–48-hour standard delivery</p>
                      <p className="text-sm text-muted-foreground">
                        Turnaround is confirmed with the scope in your written quote
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Content */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Aerial media with a property and project focus
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Orion Aerial Media is owned and operated by Clark Sarge, an FAA Part 107 remote pilot based near
              Williamsport, Pennsylvania. The business focuses on aerial photography and video for real estate
              listings, construction progress records, and commercial property media.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Each project starts with the views you need and a written scope. Flights are planned around airspace,
              weather, and site conditions, and selected images are edited for color and horizon. The result is a
              practical set of aerial files for marketing, project updates, and visual documentation.
            </p>

            {/* Credentials */}
            <div className="mb-8">
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Credentials & Focus
              </h4>
              <div className="flex flex-wrap gap-6 items-start">
                <div className="flex-shrink-0" data-testid="part107-badge">
                  <Part107Badge size="md" />
                </div>
                <div className="flex flex-col gap-3 justify-center flex-1 min-w-[160px]">
                  {credentials.map((credential, index) => (
                    <div key={credential} className="flex items-center gap-2" data-testid={`cert-${index}`}>
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-foreground">{credential}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="mb-8">
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                What We Offer
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((service, index) => (
                  <div key={service} className="flex items-center gap-2" data-testid={`service-${index}`}>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                    <span className="text-sm text-foreground">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button size="lg" onClick={scrollToContact} data-testid="button-contact">
              Get In Touch
            </Button>
          </div>
        </div>

        {/* Value Propositions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-border">
          <div className="text-center" data-testid="value-local">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
            <h4 className="font-semibold text-foreground mb-2">Local & Owner-Operated</h4>
            <p className="text-sm text-muted-foreground">
              Based near Williamsport, with shoots planned around the property and local conditions
            </p>
          </div>
          <div className="text-center" data-testid="value-reliability">
            <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
            <h4 className="font-semibold text-foreground mb-2">Reliable Delivery</h4>
            <p className="text-sm text-muted-foreground">
              24–48-hour standard delivery for photo packages, with timing confirmed in the quote
            </p>
          </div>
          <div className="text-center" data-testid="value-quality">
            <Award className="w-12 h-12 text-primary mx-auto mb-4" />
            <h4 className="font-semibold text-foreground mb-2">Professional Quality</h4>
            <p className="text-sm text-muted-foreground">
              4K video and high-resolution stills with professional post-processing
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}