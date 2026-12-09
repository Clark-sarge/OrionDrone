import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'wouter';
import orionLogo from '@assets/OrionA_logo_1766454007989.jpg';
import { useSectionNavigation } from '@/hooks/use-section-navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const goToSection = useSectionNavigation();

  const serviceLinks = [
    {
      label: 'Real Estate Drone Photography',
      href: '/real-estate-drone-photography-williamsport-pa/',
      testId: 'footer-service-real-estate',
    },
    {
      label: 'Construction Progress Documentation',
      href: '/construction-progress-documentation/',
      testId: 'footer-service-construction',
    },
    {
      label: 'Aerial Visual Documentation',
      href: '/inspection-support/',
      testId: 'footer-service-inspection',
    },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/">
              <div className="flex items-center gap-2 mb-4">
                <img
                  src={orionLogo}
                  alt="Orion Aerial Media - Professional Drone Photography"
                  className="h-12 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
              Aerial photography and video for real estate and construction near Williamsport, PA. Owner-operated by
              Clark Sarge, an FAA Part 107 remote pilot.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:570-441-9444"
                className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                data-testid="footer-contact-phone"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-foreground">570-441-9444</span>
              </a>
              <a
                href="mailto:orionaerial22@gmail.com"
                className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                data-testid="footer-contact-email"
              >
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-foreground">orionaerial22@gmail.com</span>
              </a>
              <div className="flex items-center gap-2 text-sm" data-testid="footer-contact-location">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-foreground">Williamsport, PA & nearby</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
                    data-testid={service.testId}
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('portfolio')}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid="footer-link-portfolio"
                >
                  View Portfolio
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('about')}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid="footer-link-about"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('contact')}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('faq')}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid="footer-link-faq"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('services')}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid="footer-link-pricing"
                >
                  Pricing
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Call to Action */}
        <div className="py-8 border-t border-border">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-foreground mb-2">Ready to Get Started?</h3>
            <p className="text-muted-foreground mb-4">
              Tell us about the property or site and the views you need. Quote requests are answered within one
              business day.
            </p>
            <Button size="lg" onClick={() => goToSection('contact')} data-testid="footer-cta-quote">
              Get Free Quote
            </Button>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div>
              <p>&copy; {currentYear} Orion Aerial Media. All rights reserved.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                href="/privacy-policy/"
                className="hover:text-primary transition-colors"
                data-testid="footer-legal-privacy"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service/"
                className="hover:text-primary transition-colors"
                data-testid="footer-legal-terms"
              >
                Terms of Service
              </Link>
              <Link
                href="/licensing-info/"
                className="hover:text-primary transition-colors"
                data-testid="footer-legal-licensing"
              >
                Licensing Info
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}