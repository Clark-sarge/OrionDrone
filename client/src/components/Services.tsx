import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, Building2, Camera, Clock, Shield, CheckCircle } from 'lucide-react';
import { packages, packageNotes, type PackageId } from '@/data/packages';

interface ServicesProps {
  onSelectPackage: (serviceType: string) => void;
}

const packageIcons: Record<PackageId, typeof Home> = {
  'real-estate': Home,
  construction: Building2,
  commercial: Camera,
};

export default function Services({ onSelectPackage }: ServicesProps) {
  return (
    <section id="services" aria-label="Drone Photography Services" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Aerial Photography Packages
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Clear starting scopes for real estate, construction, and commercial aerial media near Williamsport and
            North-Central Pennsylvania.
          </p>
        </header>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {packages.map((pkg) => {
            const Icon = packageIcons[pkg.id];
            return (
              <Card
                key={pkg.id}
                className={`relative hover-elevate ${pkg.popular ? 'border-primary' : ''}`}
                data-testid={`card-service-${pkg.id}`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    For Property Listings
                  </span>
                )}
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold">{pkg.name}</CardTitle>
                  <p className="text-2xl font-bold text-primary">{pkg.price}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">{pkg.description}</p>
                  <ul className="space-y-2 mb-6">
                    {pkg.deliverables.map((item, index) => (
                      <li key={item} className="flex items-start gap-2" data-testid={`feature-${pkg.id}-${index}`}>
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                        <span className="text-sm text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    variant={pkg.popular ? 'default' : 'outline'}
                    onClick={() => onSelectPackage(pkg.id)}
                    data-testid={`button-select-${pkg.id}`}
                    aria-label={`Select ${pkg.name} package and go to the quote form`}
                  >
                    Select Package
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto mb-12 text-center space-y-2">
          {packageNotes.map((note) => (
            <p key={note} className="text-sm text-muted-foreground">
              {note}
            </p>
          ))}
          <p className="text-sm text-muted-foreground">
            Aerial imagery documents visible conditions only. It does not replace hands-on or code inspection,
            engineering assessment, or licensed surveying.
          </p>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 border-t border-border">
          <div className="text-center" data-testid="trust-licensed">
            <Shield className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">FAA Part 107 Remote Pilot</h3>
            <p className="text-sm text-muted-foreground">Owner-operated by Clark Sarge under FAA Part 107</p>
          </div>
          <div className="text-center" data-testid="trust-delivery">
            <Clock className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">Standard Turnaround</h3>
            <p className="text-sm text-muted-foreground">24–48-hour standard delivery on photo packages</p>
          </div>
          <div className="text-center" data-testid="trust-quality">
            <CheckCircle className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">Professional Quality</h3>
            <p className="text-sm text-muted-foreground">4K video and high-resolution stills with professional editing</p>
          </div>
        </div>
      </div>
    </section>
  );
}