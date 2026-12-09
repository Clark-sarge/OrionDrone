import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Link } from 'wouter';
import orionLogo from '@assets/OrionA_logo_1766454007989.jpg';
import { useSectionNavigation } from '@/hooks/use-section-navigation';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const goToSection = useSectionNavigation();

  const handleNavigation = (sectionId: string) => {
    goToSection(sectionId);
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { name: 'Home', sectionId: 'home' },
    { name: 'Services', sectionId: 'services' },
    { name: 'Portfolio', sectionId: 'portfolio' },
    { name: 'About', sectionId: 'about' },
    { name: 'Contact', sectionId: 'contact' },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50" aria-label="Main navigation">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 hover-elevate rounded-md px-2 py-1" data-testid="link-home">
              <img src={orionLogo} alt="Orion Aerial Media" className="h-12 w-auto object-contain" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.sectionId)}
                className={`text-sm font-medium transition-colors hover-elevate rounded-md px-3 py-2 ${
                  activeSection === item.sectionId
                    ? 'text-primary bg-primary/10'
                    : 'text-foreground hover:text-primary'
                }`}
                data-testid={`link-${item.name.toLowerCase()}`}
              >
                {item.name}
              </button>
            ))}
            <Button onClick={() => handleNavigation('contact')} data-testid="button-quote">
              Get Quote
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4" id="mobile-navigation">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.sectionId)}
                  className={`w-full text-left text-sm font-medium py-2 px-3 rounded-md transition-colors hover-elevate ${
                    activeSection === item.sectionId
                      ? 'text-primary bg-primary/10'
                      : 'text-foreground hover:text-primary'
                  }`}
                  data-testid={`mobile-link-${item.name.toLowerCase()}`}
                >
                  {item.name}
                </button>
              ))}
              <Button className="mt-2" onClick={() => handleNavigation('contact')} data-testid="mobile-button-quote">
                Get Quote
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}