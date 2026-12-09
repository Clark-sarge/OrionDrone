import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Expand } from 'lucide-react';
import luxuryHome from '@assets/MAX_0008_1759795206272.jpg';
import constructionSite from '@assets/MAX_0004_1759795364477.jpg';
import commercialProperty from '@assets/MAX_0115_1759795130328.jpg';
import commercialBuilding2 from '@assets/MAX_0027_1760315956784.jpg';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const portfolioItems = [
    {
      id: 1,
      title: 'Residential Property — Aerial View',
      category: 'real-estate',
      image: luxuryHome,
      description:
        'Representative example of an aerial property view, showing how a home, its lot, and nearby context can be presented from above.',
    },
    {
      id: 2,
      title: 'Residential Construction — Progress View',
      category: 'construction',
      image: constructionSite,
      description:
        'Representative example of aerial construction documentation, showing visible site conditions and progress from a repeatable vantage point.',
    },
    {
      id: 3,
      title: 'Commercial Property — Site Context',
      category: 'commercial',
      image: commercialProperty,
      description:
        'Representative example of commercial aerial media, including the building, parking areas, and surrounding green space.',
    },
    {
      id: 4,
      title: 'Commercial Facility — Aerial Overview',
      category: 'commercial',
      image: commercialBuilding2,
      description:
        'Representative example of an aerial overview for a commercial facility, with multiple site-context views in one image set.',
    },
  ];

  const categories = [
    { id: 'all', name: 'All Examples', count: portfolioItems.length },
    {
      id: 'real-estate',
      name: 'Real Estate',
      count: portfolioItems.filter((item) => item.category === 'real-estate').length,
    },
    {
      id: 'construction',
      name: 'Construction',
      count: portfolioItems.filter((item) => item.category === 'construction').length,
    },
    {
      id: 'commercial',
      name: 'Commercial',
      count: portfolioItems.filter((item) => item.category === 'commercial').length,
    },
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" aria-label="Drone Photography Portfolio" className="py-16 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Representative Aerial Work
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            A selection of aerial imagery showing the style of real estate, construction, and commercial deliverables.
            These are representative examples, not client case studies.
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.id)}
                className="gap-2"
                data-testid={`filter-${category.id}`}
                aria-pressed={selectedCategory === category.id}
              >
                {category.name}
                <Badge variant="secondary" className="text-xs">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </header>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredItems.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <Card
                  className="group overflow-hidden hover-elevate cursor-pointer"
                  data-testid={`portfolio-item-${item.id}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`View larger image: ${item.title}`}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      event.currentTarget.click();
                    }
                  }}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={item.image}
                      alt={`${item.title} - representative aerial photography by Orion Aerial Media`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <Badge className="mb-2 bg-primary/20 text-white border-white/20">
                          {categories.find((cat) => cat.id === item.category)?.name}
                        </Badge>
                        <h3 className="text-white font-semibold text-lg leading-tight">{item.title}</h3>
                      </div>
                      <div className="absolute top-4 right-4">
                        <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <Expand className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-4xl w-full p-0">
                <div className="relative aspect-video w-full">
                  <img
                    src={item.image}
                    alt={`${item.title} - representative aerial photography by Orion Aerial Media`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge>{categories.find((cat) => cat.id === item.category)?.name}</Badge>
                    <span className="text-sm text-muted-foreground">Representative example</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Need aerial photos or video for a property or project near Williamsport?
          </p>
          <Button size="lg" onClick={scrollToContact} data-testid="button-start-project">
            Start Your Project
          </Button>
        </div>
      </div>
    </section>
  );
}