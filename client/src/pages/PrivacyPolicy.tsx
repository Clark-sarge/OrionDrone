import LegalPageLayout, { type LegalSectionContent } from '@/components/LegalPageLayout';
import { legalPageMeta } from '@/data/legalPageMeta';

const sections: LegalSectionContent[] = [
  {
    heading: 'Information you provide',
    paragraphs: [
      'When you request a quote, the form asks for your name, email address, phone number, company or agency, project location, preferred date, and project description. Please do not include sensitive personal or payment information in the form.',
      'The quote form is processed by Web3Forms, which forwards the submission so Orion Aerial Media can respond. Web3Forms and the hosting provider may process technical information needed to deliver the site and form.',
    ],
  },
  {
    heading: 'How information is used',
    paragraphs: ['Information submitted through the site is used to:'],
    bullets: [
      'Respond to quote requests and questions',
      'Confirm scope, scheduling, airspace, and site details',
      'Deliver files and communicate about an active project',
      'Keep ordinary business records related to inquiries and projects',
    ],
  },
  {
    heading: 'Sharing and sale of information',
    paragraphs: [
      'Orion Aerial Media does not sell personal information submitted through this website. Information may be processed by service providers used for form delivery, email, hosting, and advertising measurement, or disclosed if required by law.',
      'The site uses a Google Ads tag to measure advertising and quote conversions. Google may collect device, browser, and usage information and may use cookies or similar technologies under its own policies.',
    ],
  },
  {
    heading: 'Retention and your choices',
    paragraphs: [
      'Inquiry and project information is kept only as long as reasonably needed to respond, complete the work, and maintain ordinary business records. You can ask about the information you submitted or request correction or deletion by using the contact details below.',
    ],
  },
  {
    heading: 'Changes to this page',
    paragraphs: [
      'This page may be updated when the website, form, or service providers change. The last-updated date above shows when it was most recently revised.',
    ],
  },
];

const meta = legalPageMeta.privacy;

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title={meta.title}
      description={meta.description}
      path={meta.path}
      intro={meta.intro}
      sections={sections}
    />
  );
}