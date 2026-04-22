import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Award, Users, Clock, Shield } from 'lucide-react';
import pilotImage from '@assets/generated_images/Professional_drone_pilot_portrait_bbb0b912.png';
import Part107Badge from '@/components/Part107Badge';

export default function About() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  //todo: remove mock functionality
  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '5', label: 'Years Experience' },
    { number: '99%', label: 'Client Satisfaction' }
  ];

  const certifications = [
    'FAA Part 107 Remote Pilot License',
    'Fully Insured ($2M Liability)',
    'Professional Drone Operations',
    'Real Estate Photography Certified'
  ];

  const services = [
    'Real Estate Aerial Photography',
    'Construction Progress Documentation',
    'Commercial Property Marketing',
    '4K Video & Photography',
    'Same-Day Delivery Available',
    'Professional Editing & Color Correction'
  ];

  return (
    <section id="about" aria-label="About Our Drone Photography Company" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About Orion Aerial Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional drone photography and aerial video services with years of experience serving the real estate and construction industries. Licensed UAS pilot delivering exceptional media results.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Stats */}
          <div>
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center" data-testid={`stat-${index}`}>
                  <CardContent className="py-6">
                    <div className="text-3xl font-bold text-primary mb-1">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Column - Content */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Trusted by Industry Professionals
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              With over 5 years of experience in aerial photography and video production, Orion Aerial Solutions specializes in providing 
              high-quality drone photography and UAS media services for real estate agents, property developers, and 
              construction companies throughout central and northern PA.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our FAA Part 107 certified UAS pilot brings technical expertise and artistic vision to every project, 
              ensuring you receive professional drone photography and aerial video results that exceed expectations. We understand the unique 
              requirements of the real estate and construction industries, delivering images and video media that help you 
              market properties effectively and document project progress accurately.
            </p>

            {/* Certifications */}
            <div className="mb-8">
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Certifications & Insurance
              </h4>
              <div className="flex flex-wrap gap-6 items-start">
                {/* Part 107 Badge */}
                <div className="flex-shrink-0" data-testid="part107-badge">
                  <Part107Badge size="md" />
                </div>
                {/* Certification list */}
                <div className="flex flex-col gap-3 justify-center flex-1 min-w-[160px]">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-2" data-testid={`cert-${index}`}>
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-foreground">{cert}</span>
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
                  <div key={index} className="flex items-center gap-2" data-testid={`service-${index}`}>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                    <span className="text-sm text-foreground">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button size="lg" onClick={scrollToContact} data-testid="button-contact">Get In Touch</Button>
          </div>
        </div>

        {/* Value Propositions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-border">
          <div className="text-center" data-testid="value-experience">
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
            <h4 className="font-semibold text-foreground mb-2">Industry Experience</h4>
            <p className="text-sm text-muted-foreground">
              Deep understanding of real estate and construction photography requirements
            </p>
          </div>
          <div className="text-center" data-testid="value-reliability">
            <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
            <h4 className="font-semibold text-foreground mb-2">Reliable Delivery</h4>
            <p className="text-sm text-muted-foreground">
              Consistent on-time delivery with 24-48 hour turnaround for most projects
            </p>
          </div>
          <div className="text-center" data-testid="value-quality">
            <Award className="w-12 h-12 text-primary mx-auto mb-4" />
            <h4 className="font-semibold text-foreground mb-2">Professional Quality</h4>
            <p className="text-sm text-muted-foreground">
              4K resolution with professional post-processing and color correction
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}