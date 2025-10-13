import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Expand, MapPin, Calendar } from 'lucide-react';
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
  
  //todo: remove mock functionality
  const portfolioItems = [
    {
      id: 1,
      title: 'Commercial Building Complex',
      category: 'real-estate',
      image: luxuryHome,
      location: 'Central PA',
      date: '2024-03-15',
      description: 'Professional aerial photography showcasing commercial property with surrounding landscape and parking facilities.'
    },
    {
      id: 2,
      title: 'Residential Construction Progress',
      category: 'construction',
      image: constructionSite,
      location: 'North PA',
      date: '2024-03-10',
      description: 'Construction documentation capturing building progress and site development for residential project.'
    },
    {
      id: 3,
      title: 'Commercial Property Complex',
      category: 'commercial',
      image: commercialProperty,
      location: 'Central PA',
      date: '2024-03-05',
      description: 'Comprehensive aerial coverage of commercial building complex with parking and surrounding green space.'
    },
    {
      id: 4,
      title: 'Residential Property',
      category: 'real-estate',
      image: luxuryHome,
      location: 'North PA',
      date: '2024-02-28',
      description: 'Aerial photography showcasing residential property with beautiful rural surroundings and landscape.'
    },
    {
      id: 5,
      title: 'New Construction Site',
      category: 'construction',
      image: constructionSite,
      location: 'Central PA',
      date: '2024-02-20',
      description: 'Construction site documentation showing building phases and property development progress.'
    },
    {
      id: 6,
      title: 'Commercial Building',
      category: 'commercial',
      image: commercialProperty,
      location: 'North PA',
      date: '2024-02-15',
      description: 'Professional aerial documentation of commercial property showcasing facilities and site layout.'
    },
    {
      id: 7,
      title: 'Commercial Facility with Parking',
      category: 'commercial',
      image: commercialBuilding2,
      location: 'Central PA',
      date: '2024-03-20',
      description: 'Aerial view of commercial building complex with extensive parking facilities and surrounding infrastructure.'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects', count: portfolioItems.length },
    { id: 'real-estate', name: 'Real Estate', count: portfolioItems.filter(item => item.category === 'real-estate').length },
    { id: 'construction', name: 'Construction', count: portfolioItems.filter(item => item.category === 'construction').length },
    { id: 'commercial', name: 'Commercial', count: portfolioItems.filter(item => item.category === 'commercial').length }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-16 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Our Portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore our recent aerial photography projects showcasing the quality and expertise we bring to every shoot
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => {
                  console.log(`Portfolio filter changed to: ${category.id}`);
                  setSelectedCategory(category.id);
                }}
                className="gap-2"
                data-testid={`filter-${category.id}`}
              >
                {category.name}
                <Badge variant="secondary" className="text-xs">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredItems.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <Card className="group overflow-hidden hover-elevate cursor-pointer" data-testid={`portfolio-item-${item.id}`}>
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <Badge className="mb-2 bg-primary/20 text-white border-white/20">
                          {categories.find(cat => cat.id === item.category)?.name}
                        </Badge>
                        <h3 className="text-white font-semibold text-lg leading-tight">{item.title}</h3>
                        <div className="flex items-center gap-4 text-white/80 text-sm mt-1">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {item.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(item.date).toLocaleDateString()}
                          </div>
                        </div>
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
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge>{categories.find(cat => cat.id === item.category)?.name}</Badge>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <Calendar className="w-3 h-3" />
                      {new Date(item.date).toLocaleDateString()}
                    </div>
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
          <p className="text-muted-foreground mb-4">Ready to showcase your property with professional aerial photography?</p>
          <Button size="lg" onClick={scrollToContact} data-testid="button-start-project">Start Your Project</Button>
        </div>
      </div>
    </section>
  );
}