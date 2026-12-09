import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import Seo from '@/components/Seo';

export interface LegalSectionContent {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  title: string;
  description: string;
  path: string;
  intro: string;
  sections: LegalSectionContent[];
  children?: ReactNode;
}

export const LAST_UPDATED = 'December 9, 2026';

export default function LegalPageLayout({
  title,
  description,
  path,
  intro,
  sections,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="bg-background">
      <Seo title={`${title} | Orion Aerial Media`} description={description} path={path} />

      <section className="bg-muted/50 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{title}</h1>
          <p className="text-muted-foreground leading-relaxed">{intro}</p>
          <p className="text-sm text-muted-foreground mt-4">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold text-foreground mb-3">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-muted-foreground leading-relaxed mb-3">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 mt-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                      <span className="text-muted-foreground">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {children}
        </div>

        <div className="mt-12 rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">Questions?</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Contact Orion Aerial Media about this page or an aerial project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 text-sm">
            <a href="mailto:orionaerial22@gmail.com" className="inline-flex items-center gap-2 text-primary hover:underline">
              <Mail className="w-4 h-4" />
              orionaerial22@gmail.com
            </a>
            <a href="tel:570-441-9444" className="inline-flex items-center gap-2 text-primary hover:underline">
              <Phone className="w-4 h-4" />
              570-441-9444
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}