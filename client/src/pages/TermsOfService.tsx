import LegalPageLayout, { type LegalSectionContent } from '@/components/LegalPageLayout';
import { legalPageMeta } from '@/data/legalPageMeta';

const sections: LegalSectionContent[] = [
  {
    heading: 'Quotes and project scope',
    paragraphs: [
      'Prices shown on this website are starting points, not final quotes. The written quote for your project confirms the deliverables, price, travel, scheduling, usage, weather rescheduling, and revision terms. Work begins only after the scope is agreed.',
    ],
  },
  {
    heading: 'Scheduling, weather, and airspace',
    paragraphs: [
      'Shoots are by appointment. Wind, rain, visibility, airspace restrictions, and site hazards can change whether or when a flight is possible. The remote pilot may delay, reschedule, modify, or decline a flight when safety or legal requirements call for it.',
    ],
  },
  {
    heading: 'Deliverables, files, and revisions',
    paragraphs: [
      'Deliverables are the edited photos or video listed in the written quote. Raw or unedited files, additional revisions, extra locations, and recurring visits are not included unless the quote specifically lists them.',
      'Delivery estimates begin after the shoot and depend on the agreed scope and conditions. Any concerns about delivered files should be raised promptly so they can be reviewed against the quote.',
    ],
  },
  {
    heading: 'Use of imagery',
    paragraphs: [
      'Permitted use of delivered photos and video is confirmed in the written quote. If a project needs a specific marketing, MLS, advertising, or organizational use, include it in the quote request so the scope is clear before work begins.',
    ],
  },
  {
    heading: 'Aerial documentation is not a professional assessment',
    paragraphs: [
      'Aerial photos and video show visible conditions from the captured viewpoints. They do not replace hands-on or code inspection, engineering assessment, or licensed surveying, and they do not establish structural condition, code compliance, property boundaries, or measurements.',
      'A qualified professional should evaluate the imagery for its intended purpose and determine whether closer access, testing, or a survey is needed.',
    ],
  },
  {
    heading: 'Website examples and updates',
    paragraphs: [
      'Portfolio images on this site are presented as representative examples of aerial deliverables, not as client case studies or promised results. Website content, packages, and these terms may be updated; the last-updated date above shows the latest revision.',
    ],
  },
];

const meta = legalPageMeta.terms;

export default function TermsOfService() {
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