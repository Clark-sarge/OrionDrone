import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Home, Building2, Camera, Clock, Shield, Star } from 'lucide-react';

interface ServicesProps {
  onSelectPackage: (serviceType: string) => void;
}

export default function Services({ onSelectPackage }: ServicesProps) {
  //todo: remove mock functionality
  const services = [
    {
      id: 'real-estate',
      icon: Home,
      title: 'Real Estate Drone Photography',
      description: 'Stunning aerial photography that showcases real estate properties from the best angles, highlighting unique features and surrounding areas for effective property marketing.',
      features: ['Property Exterior Shots', 'Neighborhood Context', 'Luxury Home Showcases', 'Land Development'],
      price: 'Starting at $299',
      popular: true
    },
    {
      id: 'construction',
      icon: Building2,
      title: 'Construction Aerial Documentation',
      description: 'Professional drone photography for progress monitoring and site documentation. Aerial video and photography for construction projects of all sizes.',
      features: ['Progress Documentation', 'Site Surveys', 'Safety Inspections', 'Project Timelines'],
      price: 'Starting at $399',
      popular: false
    },
    {
      id: 'commercial',
      icon: Camera,
      title: 'Commercial Property Media',
      description: 'Comprehensive drone photography and aerial video for commercial real estate, office complexes, and industrial facilities.',
      features: ['Office Complexes', 'Industrial Sites', 'Retail Centers', 'Mixed-Use Properties'],
      price: 'Starting at $499',
      popular: false
    }
  ];

  return (
    <section id="services" aria-label="Drone Photography Services" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Professional Drone Photography Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized aerial photography and video solutions from a licensed UAS pilot, tailored for real estate professionals and construction companies
          </p>
        </header>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.id} className={`relative hover-elevate ${service.popular ? 'border-primary' : ''}`} data-testid={`card-service-${service.id}`}>
                {service.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary" data-testid="badge-popular">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                  <p className="text-2xl font-bold text-primary">{service.price}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2" data-testid={`feature-${service.id}-${index}`}>
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={service.popular ? "default" : "outline"} 
                    onClick={() => onSelectPackage(service.id)}
                    data-testid={`button-select-${service.id}`}
                  >
                    Select Package
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 border-t border-border">
          <div className="text-center" data-testid="trust-licensed">
            <Shield className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">Licensed & Insured</h3>
            <p className="text-sm text-muted-foreground">FAA Part 107 certified pilots with full liability coverage</p>
          </div>
          <div className="text-center" data-testid="trust-delivery">
            <Clock className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">Fast Turnaround</h3>
            <p className="text-sm text-muted-foreground">High-quality results delivered within 24-48 hours</p>
          </div>
          <div className="text-center" data-testid="trust-quality">
            <Star className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">Professional Quality</h3>
            <p className="text-sm text-muted-foreground">4K resolution with professional editing and color correction</p>
          </div>
        </div>
      </div>
    </section>
  );
}