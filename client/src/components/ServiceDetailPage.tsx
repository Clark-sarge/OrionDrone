import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, ArrowLeft, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import FaqSection from '@/components/FaqSection';
import { getPackage } from '@/data/packages';
import { servicePages, type ServicePageContent } from '@/data/servicePages';
import { goToQuoteOnHomepage } from '@/hooks/use-section-navigation';

interface ServiceDetailPageProps {
  page: ServicePageContent;
}

export default function ServiceDetailPage({ page }: ServiceDetailPageProps) {
  const pkg = page.packageId ? getPackage(page.packageId) : undefined;
  const relatedPages = servicePages.filter((item) => item.slug !== page.slug);

  return (
    <div className="bg-background">
      <Seo title={page.seoTitle} description={page.seoDescription} path={`/${page.slug}`} />

      <section className="bg-muted/50 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
          <Badge variant="secondary" className="mb-4">
            {page.eyebrow}
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 max-w-4xl">
            {page.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed mb-8">{page.intro}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={() => goToQuoteOnHomepage(page.quoteServiceId)} data-testid="button-service-quote">
              Request a Quote
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="tel:570-441-9444">
                <Phone className="w-4 h-4" />
                570-441-9444
              </a>
            </Button>
          </div>
          {pkg && (
            <p className="mt-5 text-sm text-muted-foreground">
              {pkg.shortName} package: <span className="font-semibold text-foreground">{pkg.price}</span>
            </p>
          )}
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-5">What this service is useful for</h2>
            <ul className="space-y-3">
              {page.bestFor.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Typical deliverables</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {page.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                    <span className="text-sm text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-14 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">How a project works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.process.map((step, index) => (
              <Card key={step.title}>
                <CardContent className="pt-6">
                  <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center mb-4">
                    {index + 1}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-5">Scope and limitations</h2>
          <ul className="space-y-3">
            {page.limitations.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Final scope, travel, scheduling, usage, weather rescheduling, and revisions are confirmed in the written quote.
          </p>
        </div>
      </section>

      <FaqSection faqs={page.faqs} description="Straight answers about scope, scheduling, and deliverables." />

      <section className="py-14 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Tell us about the property or site</h2>
          <p className="mb-7 text-primary-foreground/85">
            Share the location, preferred timing, and the views you need. Quote requests are answered within one business day.
          </p>
          <Button size="lg" variant="secondary" onClick={() => goToQuoteOnHomepage(page.quoteServiceId)}>
            Request a Quote
          </Button>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Other aerial services</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            {relatedPages.map((related) => (
              <Link
                key={related.slug}
                href={`/${related.slug}/`}
                className="text-sm text-primary hover:underline"
              >
                {related.eyebrow}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}