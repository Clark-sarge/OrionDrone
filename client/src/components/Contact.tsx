import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail, MapPin, Clock, Calendar, Camera } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ContactProps {
  preselectedService?: string;
  onServiceSelected?: () => void;
}

const WEB3FORMS_ACCESS_KEY = 'dd1d19aa-cb75-4ef6-9f05-ad10d7b84b18';

const serviceTypeMap: Record<string, string> = {
  'real-estate': 'Real Estate Photography',
  'construction': 'Construction Documentation',
  'commercial': 'Commercial Properties',
  'custom': 'Custom Project',
};

export default function Contact({ preselectedService = '', onServiceSelected }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: '',
    projectDate: '',
    location: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, serviceType: preselectedService }));
      if (onServiceSelected) {
        onServiceSelected();
      }
    }
  }, [preselectedService, onServiceSelected]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const serviceTypeName = serviceTypeMap[formData.serviceType] || formData.serviceType || 'General Inquiry';

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Quote Request - ${serviceTypeName} (${formData.name})`,
          from_name: 'Orion Aerial Media Website',
          replyto: formData.email,
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          company: formData.company || 'Not provided',
          service_type: serviceTypeName,
          preferred_date: formData.projectDate || 'Not specified',
          location: formData.location,
          message: formData.message || 'No additional description provided',
          botcheck: '',
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Track Google Ads conversion
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'conversion', {
            'send_to': 'AW-17794431413/EZ6zCJ-639UbELXzhaVC'
          });
        }

        toast({
          title: "Quote Request Sent!",
          description: "We'll get back to you within 2 hours during business hours.",
        });

        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          serviceType: '',
          projectDate: '',
          location: '',
          message: ''
        });
      } else {
        throw new Error(result.message || 'Failed to submit form');
      }
    } catch (error) {
      console.error('Quote submission error:', error);
      toast({
        title: "Failed to Send Request",
        description: "Please try again or call us at 570-441-9444.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  //todo: remove mock functionality
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '570-441-9444',
      action: 'Call Now'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'orionaerial22@gmail.com',
      action: 'Send Email'
    },
    {
      icon: MapPin,
      title: 'Service Area',
      details: 'Central and North PA',
      action: 'View Coverage'
    },
    {
      icon: Clock,
      title: 'Response Time',
      details: 'Within 2 hours during business hours',
      action: 'Learn More'
    }
  ];

  return (
    <section id="contact" className="py-16 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Get Your Free Quote
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to capture stunning aerial views of your property? Get a personalized quote in minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-primary" />
                  Project Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Your full name"
                        required
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your@email.com"
                        required
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="xxx-xxx-xxxx"
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <Label htmlFor="company">Company/Agency</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        placeholder="Your company name"
                        data-testid="input-company"
                      />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="serviceType">Service Type *</Label>
                      <Select 
                        value={formData.serviceType} 
                        onValueChange={(value) => handleInputChange('serviceType', value)} 
                        required
                      >
                        <SelectTrigger data-testid="select-service-type">
                          <SelectValue placeholder="Select service type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="real-estate">Real Estate Photography</SelectItem>
                          <SelectItem value="construction">Construction Documentation</SelectItem>
                          <SelectItem value="commercial">Commercial Properties</SelectItem>
                          <SelectItem value="custom">Custom Project</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="projectDate">Preferred Date</Label>
                      <Input
                        id="projectDate"
                        type="date"
                        value={formData.projectDate}
                        onChange={(e) => handleInputChange('projectDate', e.target.value)}
                        data-testid="input-project-date"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="location">Project Location *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      placeholder="City, State or full address"
                      required
                      data-testid="input-location"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Project Description</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us about your project, specific requirements, and any questions you have..."
                      rows={4}
                      data-testid="textarea-message"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full" 
                    disabled={isSubmitting}
                    data-testid="button-submit-quote"
                  >
                    {isSubmitting ? 'Sending Request...' : 'Get Free Quote'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  const getLink = () => {
                    if (info.title === 'Phone') return 'tel:570-441-9444';
                    if (info.title === 'Email') return 'mailto:orionaerial22@gmail.com';
                    return '#';
                  };
                  
                  return (
                    <div key={index} className="flex items-start gap-3" data-testid={`contact-info-${index}`}>
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{info.title}</h4>
                        <p className="text-sm text-muted-foreground mb-1">{info.details}</p>
                        <Button variant="ghost" size="sm" className="h-auto p-0 text-xs" asChild>
                          <a href={getLink()}>
                            {info.action}
                          </a>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Quick Response Badge */}
            <Card>
              <CardContent className="p-6 text-center">
                <Badge className="mb-3" variant="secondary">
                  Quick Response Guarantee
                </Badge>
                <h4 className="font-semibold text-foreground mb-2">2-Hour Response Time</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  We typically respond to quote requests within 2 hours during business hours.
                </p>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  Monday - Saturday, 8AM - 6PM PST
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}