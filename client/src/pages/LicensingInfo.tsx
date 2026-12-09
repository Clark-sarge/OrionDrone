import LegalPageLayout, { type LegalSectionContent } from '@/components/LegalPageLayout';
import { legalPageMeta } from '@/data/legalPageMeta';

const sections: LegalSectionContent[] = [
  {
    heading: 'FAA Part 107 remote pilot',
    paragraphs: [
      'Orion Aerial Media is owner-operated by Clark Sarge, who holds an FAA Part 107 remote pilot certificate. Where applicable, flights are conducted under the Federal Aviation Administration’s small unmanned aircraft rules in 14 CFR Part 107.',
      'Part 107 certification concerns the legal operation of a small unmanned aircraft. It is not a manned aircraft pilot license, an engineering credential, a home inspection license, or a surveying license.',
    ],
  },
  {
    heading: 'Flight planning and operating limits',
    paragraphs: [
      'Each location is reviewed for airspace, nearby obstacles, people, property conditions, and weather. Airspace authorization is requested where required and available. Operations are planned around applicable requirements such as visual line of sight and altitude limits.',
      'Not every requested view can be flown. The remote pilot may change the flight path, postpone, or decline a flight when conditions or restrictions prevent safe, legal operation.',
    ],
  },
  {
    heading: 'What aerial documentation does not replace',
    paragraphs: [
      'Aerial imagery is a visual record of visible conditions at the time of the flight. It does not replace hands-on or code inspection, engineering assessment, or licensed surveying.',
      'Photos and video do not by themselves establish code compliance, structural capacity, concealed conditions, property boundaries, or precise measurements. Qualified professionals should interpret the imagery and decide whether closer access or additional work is required.',
    ],
  },
  {
    heading: 'Project-specific details',
    paragraphs: [
      'Credential, site-access, and usage details relevant to a project can be discussed during quoting. Final deliverables, scheduling, and limitations are documented in the written quote.',
    ],
  },
];

const meta = legalPageMeta.licensing;

export default function LicensingInfo() {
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