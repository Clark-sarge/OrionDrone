import type { ServiceFaq } from '@/data/servicePages';

interface FaqSectionProps {
  id?: string;
  title?: string;
  description?: string;
  faqs: ServiceFaq[];
  className?: string;
}

export default function FaqSection({
  id = 'faq',
  title = 'Frequently Asked Questions',
  description,
  faqs,
  className = '',
}: FaqSectionProps) {
  return (
    <section id={id} aria-label={title} className={`py-16 bg-background ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{title}</h2>
          {description && <p className="text-lg text-muted-foreground">{description}</p>}
        </header>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-lg border border-border bg-card px-5 py-4"
            >
              <summary className="cursor-pointer list-none font-semibold text-foreground flex items-start justify-between gap-4">
                <span>{faq.question}</span>
                <span className="text-primary transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}