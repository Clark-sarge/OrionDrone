import { Button } from '@/components/ui/button';
import { PlayCircle, CheckCircle } from 'lucide-react';
import heroImage from '@assets/CentralPAFarmImage0223_1760570721405.png';
import Part107Badge from '@/components/Part107Badge';

interface HeroProps {
  onBookSession: () => void;
}

export default function Hero({ onBookSession }: HeroProps) {
  const scrollToPortfolio = () => {
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" aria-label="Hero Section" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Professional drone aerial photography of Pennsylvania farmland - Orion Aerial Solutions UAS pilot services"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-sky-400 mb-2">
            ORION AERIAL SOLUTIONS
          </h2>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Professional Drone Photography
          <span className="block text-sky-400">for Real Estate & Construction</span>
        </h1>
        
        <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
          Capture stunning aerial photography and video that showcase your properties and construction projects from above. 
          Licensed UAS pilot with professional media services trusted by real estate and construction professionals.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="text-lg px-8 py-6" onClick={onBookSession} data-testid="button-book-now">
            Book Your Session
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 py-6 bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30" 
            onClick={scrollToPortfolio}
            data-testid="button-view-portfolio"
          >
            <PlayCircle className="w-5 h-5 mr-2" />
            View Portfolio
          </Button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-white">
          <div className="flex items-center justify-center gap-2" data-testid="feature-licensed">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium">Licensed & Insured</span>
          </div>
          <div className="flex items-center justify-center gap-2" data-testid="feature-delivery">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium">24hr Delivery</span>
          </div>
          <div className="flex items-center justify-center gap-2" data-testid="feature-quality">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium">4K+ Resolution</span>
          </div>
        </div>
      </div>

      {/* Part 107 Badge - floating trust signal */}
      <div className="absolute bottom-16 right-6 sm:right-10 opacity-90" data-testid="hero-part107-badge">
        <Part107Badge size="sm" />
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
}