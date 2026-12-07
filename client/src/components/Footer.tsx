import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'wouter';
import orionLogo from '@assets/OrionA_logo_1766454007989.jpg';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToContact = () => {
    scrollToSection('contact');
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/">
              <div className="flex items-center gap-2 mb-4">
                <img src={orionLogo} alt="Orion Aerial Media - Professional Drone Photography" className="h-12 w-auto object-contain" />
              </div>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
              Professional drone photography and aerial video services for real estate and construction industries. 
              Licensed UAS pilot, insured, and trusted by industry professionals throughout central and northern PA.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm" data-testid="footer-contact-phone">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-foreground">570-441-9444</span>
              </div>
              <div className="flex items-center gap-2 text-sm" data-testid="footer-contact-email">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-foreground">orionaerial22@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm" data-testid="footer-contact-location">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-foreground">Central and Northern PA</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-2">
              <li><button type="button" onClick={() => scrollToSection('services')} className="text-sm text-muted-foreground hover:text-primary transition-colors text-left" data-testid="footer-service-real-estate">Real Estate Drone Photography</button></li>
              <li><button type="button" onClick={() => scrollToSection('services')} className="text-sm text-muted-foreground hover:text-primary transition-colors text-left" data-testid="footer-service-construction">Construction Aerial Documentation</button></li>
              <li><button type="button" onClick={() => scrollToSection('services')} className="text-sm text-muted-foreground hover:text-primary transition-colors text-left" data-testid="footer-service-commercial">Commercial Property Media</button></li>
              <li><button type="button" onClick={() => scrollToSection('portfolio')} className="text-sm text-muted-foreground hover:text-primary transition-colors text-left" data-testid="footer-link-portfolio">View Portfolio</button></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2">
              <li><button type="button" onClick={() => scrollToSection('about')} className="text-sm text-muted-foreground hover:text-primary transition-colors text-left" data-testid="footer-link-about">About Us</button></li>
              <li><button type="button" onClick={() => scrollToSection('contact')} className="text-sm text-muted-foreground hover:text-primary transition-colors text-left" data-testid="footer-link-contact">Contact</button></li>
              <li><span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-faq">FAQ</span></li>
              <li><button type="button" onClick={() => scrollToSection('services')} className="text-sm text-muted-foreground hover:text-primary transition-colors text-left" data-testid="footer-link-pricing">Pricing</button></li>
            </ul>
            
            {/* Social Media */}
            <div className="mt-6">
              <h4 className="font-medium text-foreground mb-3">Follow Us</h4>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="w-8 h-8" asChild>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" data-testid="social-facebook">
                    <Facebook className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" className="w-8 h-8" asChild>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" data-testid="social-instagram">
                    <Instagram className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" className="w-8 h-8" asChild>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" data-testid="social-linkedin">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="py-8 border-t border-border">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-foreground mb-2">Ready to Get Started?</h3>
            <p className="text-muted-foreground mb-4">Get your free quote today and see how professional drone photography and aerial video can elevate your real estate or construction project.</p>
            <Button size="lg" onClick={scrollToContact} data-testid="footer-cta-quote">Get Free Quote</Button>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div>
              <p>&copy; {currentYear} Orion Aerial Media. All rights reserved.</p>
            </div>
            <div className="flex gap-6">
              <span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-legal-privacy">Privacy Policy</span>
              <span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-legal-terms">Terms of Service</span>
              <span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-legal-licensing">Licensing Info</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}