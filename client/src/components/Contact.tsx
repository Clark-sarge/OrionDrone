import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent,SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail, MapPin, Calendar, Camera } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getPackage, getServiceTypeLabel, isServiceType } from '@/data/packages';
import { useSectionNavigation } from '@/hooks/use-section-navigation';

interface ContactProps {
  preselectedService?: string;
  onServiceSelected?: () => void;
}

const WEB3FORMS_ACCESS_KEY = 'dd1d19aa-cb75-4ef6-9f05-ad10d7b84b18';

export default function Contact({ preselectedService = '', onServiceSelected }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: '',
    projectDate: '',
    location: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const goToSection = useSectionNavigation();

  useEffect(() => {
    if (preselectedService) {
      if (isServiceType(preselectedService)) {
        setFormData((prev) => ({ ...prev, serviceType: preselectedService }));
      }
      if (onServiceSelected) {
        onServiceSelected();
      }
    }
  }, [preselectedService, onServiceSelected]);

  const selectedPackage = getPackage(formData.serviceType);
  const selectedServiceName = getServiceTypeLabel(formData.serviceType);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const serviceTypeName = selectedServiceName || 'General Inquiry';

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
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
          selected_package: selectedPackage?.name || 'Not specified',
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
            send_to: 'AW-17794431413/EZ6zCJ-639UbELXzhaVC',
          });
        }

        toast({
          title: 'Quote Request Sent!',
          description: "We'll get back to you within one business day.",
        });

        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          serviceType: '',
          projectDate: '',
          location: '',
          message: '',
        });
      } else {
        throw new Error(result.message || 'Failed to submit form');
      }
    } catch (error) {
      console.error('Quote submission error:', error);
      toast({
        title: 'Failed to Send Request',
        description: 'Please try again or call us at 570-441-9444.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo: {
    icon: typeof Phone;
    title: string;
    details: string;
    action: string;
    href?: string;
    section?: string;
  }[] = [
    {
      icon: Phone,
      title: 'Phone',
      details: '570-441-9444',
      action: 'Call Now',
      href: 'tel:570-441-9444',
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'orionaerial22@gmail.com',
      action: 'Send Email',
      href: 'mailto:orionaerial22@gmail.com',
    },
    {
      icon: MapPin,
      title: 'Service Area',
      details: 'Williamsport, Lycoming County & nearby North-Central PA',
      action: 'View service area',
      section: 'service-area',
    },
    {
      icon: Calendar,
      title: 'Scheduling',
      details: 'Shoots by appointment · Quote replies within one business day',
      action: 'View FAQs',
      section: 'faq',
    },
  ];

  return (
    <section id="contact" className="py-16 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Request a Quote</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tell us about the property or site, the views you need, and your preferred timing. Quote requests are
            answered within one business day.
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
                <form onSubmit={handleSubmit} className="space-y-6" aria-label="Quote request form">
                  <p className="text-sm text-muted-foreground">Fields marked * are required.</p>

                  {(selectedPackage || selectedServiceName) && (
                    <div
                      className="rounded-md border border-primary/30 bg-primary/5 p-4"
                      role="status"
                      aria-live="polite"
                      data-testid="selected-package-summary"
                    >
                      <p className="text-sm font-semibold text-foreground">
                        Selected: {selectedPackage?.name || selectedServiceName}
                        {selectedPackage ? ` — ${selectedPackage.price}` : ''}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        This sets the service for your request. Final scope, travel, and scheduling are confirmed in
                        the written quote.
                      </p>
                    </div>
                  )}

                  {/* Personal Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        autoComplete="name"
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
                        name="email"
                        type="email"
                        autoComplete="email"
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
                        name="phone"
                        type="tel"
                        autoComplete="tel"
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
                        name="company"
                        autoComplete="organization"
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
                        name="serviceType"
                        value={formData.serviceType}
                        onValueChange={(value) => handleInputChange('serviceType', value)}
                        required
                      >
                        <SelectTrigger
                          id="serviceType"
                          aria-label="Service type"
                          aria-describedby="service-type-help"
                          data-testid="select-service-type"
                        >
                          <SelectValue placeholder="Select service type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="real-estate">Real Estate Photography — from $299</SelectItem>
                          <SelectItem value="construction">Construction Documentation — from $399</SelectItem>
                          <SelectItem value="commercial">Commercial Properties — from $499</SelectItem>
                          <SelectItem value="inspection-support">Inspection / Engineering Visual Documentation</SelectItem>
                          <SelectItem value="custom">Custom Project</SelectItem>
                        </SelectContent>
                      </Select>
                      <p id="service-type-help" className="text-xs text-muted-foreground mt-1">
                        Choose the closest fit. Package selection fills this automatically.
                      </p>
                    </div>
                    <div>
                      <Label htmlFor="projectDate">Preferred Date</Label>
                      <Input
                        id="projectDate"
                        name="projectDate"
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
                      name="location"
                      autoComplete="street-address"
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
                      name="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us about the property or site, the views you need, and any access or timing constraints..."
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

                  <p id="form-privacy" className="text-xs text-muted-foreground leading-relaxed">
                    Your details are sent through Web3Forms so Orion Aerial Media can respond to this request. They
                    are not sold. See the{' '}
                    <Link href="/privacy-policy/" className="text-primary hover:underline">
                      Privacy Policy
                    </Link>{' '}
                    for details.
                  </p>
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
                  return (
                    <div key={info.title} className="flex items-start gap-3" data-testid={`contact-info-${index}`}>
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{info.title}</h4>
                        <p className="text-sm text-muted-foreground mb-1">{info.details}</p>
                        {info.href ? (
                          <Button variant="ghost" size="sm" className="h-auto p-0 text-xs" asChild>
                            <a href={info.href}>{info.action}</a>
                          </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto p-0 text-xs"
                            onClick={() => goToSection(info.section || '')}
                          >
                            {info.action}
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Scheduling Card */}
            <Card>
              <CardContent className="p-6 text-center">
                <Badge className="mb-3" variant="secondary">
                  By Appointment
                </Badge>
                <h4 className="font-semibold text-foreground mb-2">Shoots by appointment</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Quote requests are answered within one business day. Flight timing depends on weather, airspace,
                  and site conditions.
                </p>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  Williamsport, PA & nearby
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}