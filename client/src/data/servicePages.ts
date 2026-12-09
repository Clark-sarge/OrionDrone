import type { PackageId } from './packages';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageContent {
  slug: string;
  packageId?: PackageId;
  quoteServiceId: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  bestFor: string[];
  deliverables: string[];
  process: { title: string; description: string }[];
  limitations: string[];
  faqs: ServiceFaq[];
}

export const servicePages: ServicePageContent[] = [
  {
    slug: 'real-estate-drone-photography-williamsport-pa',
    packageId: 'real-estate',
    quoteServiceId: 'real-estate',
    seoTitle: 'Real Estate Drone Photography in Williamsport, PA | Orion Aerial Media',
    seoDescription:
      'Aerial real estate photography near Williamsport and Lycoming County. Up to 10 edited listing photos, high-resolution and web/MLS-ready files, with 24–48-hour standard delivery.',
    eyebrow: 'Real Estate Aerial Photography',
    title: 'Real estate drone photography near Williamsport, PA',
    intro:
      'Orion Aerial Media provides aerial listing photos for homes, land, and property near Williamsport and across Lycoming County. Clark Sarge is an FAA Part 107 remote pilot focused on clear, useful views of the property and its surroundings.',
    bestFor: [
      'Residential listings that need lot, roofline, and setting context',
      'Acreage, farms, and land where ground-level photos cannot show the full parcel',
      'Agents and owners who want high-resolution and web/MLS-ready image files',
    ],
    deliverables: [
      'Up to 10 edited aerial photos for one property',
      'Up to 60 minutes on site, with the shot list agreed before the visit',
      'High-resolution and web/MLS-ready files',
      '24–48-hour standard delivery after the shoot',
      'Travel and video are quoted separately',
    ],
    process: [
      {
        title: 'Share the property',
        description:
          'Send the address, listing goals, and any must-have views. Airspace, obstacles, and weather are checked before scheduling.',
      },
      {
        title: 'Fly the planned shot list',
        description:
          'The shoot focuses on the home or parcel, approach views, and surrounding context while following FAA operating requirements.',
      },
      {
        title: 'Receive edited files',
        description:
          'Selected images are edited for color and horizon, then delivered in high-resolution and web/MLS-ready formats.',
      },
    ],
    limitations: [
      'Aerial photos show visible conditions only; they are not a property inspection, appraisal, or survey.',
      'Weather, airspace restrictions, trees, and nearby structures can limit available views.',
      'Usage, travel, and any additional deliverables are confirmed in the written quote.',
    ],
    faqs: [
      {
        question: 'How much does real estate drone photography cost near Williamsport?',
        answer:
          'The Real Estate package starts at $299 and includes up to 10 edited aerial photos for one property. Travel, video, and any extra scope are confirmed in a written quote before the shoot.',
      },
      {
        question: 'Can you fly in my neighborhood?',
        answer:
          'Every location is checked for airspace and site constraints before scheduling. Some areas require authorization or have restrictions, and safe operating conditions always come first.',
      },
      {
        question: 'Will the photos be ready for the MLS?',
        answer:
          'Yes. Standard delivery includes high-resolution files and web/MLS-ready copies. If your MLS or brokerage has specific sizing rules, share them when requesting the quote.',
      },
      {
        question: 'What happens if the weather is bad?',
        answer:
          'Wind, rain, and low visibility can make a flight unsafe or the photos unusable. Weather rescheduling is handled as described in the written quote.',
      },
    ],
  },
  {
    slug: 'construction-progress-documentation',
    packageId: 'construction',
    quoteServiceId: 'construction',
    seoTitle: 'Construction Progress Drone Documentation | Orion Aerial Media',
    seoDescription:
      'Repeatable aerial construction progress photos near Williamsport and North-Central PA. Documented viewpoints, consistent file naming, and 24–48-hour standard delivery.',
    eyebrow: 'Construction Progress Documentation',
    title: 'Construction progress documentation from the air',
    intro:
      'Orion Aerial Media creates repeatable aerial photo sets for builders, contractors, and project owners near Williamsport and across North-Central Pennsylvania. The goal is a consistent visual record of site conditions and progress—not an engineering or code assessment.',
    bestFor: [
      'Project teams that want the same viewpoints documented on each visit',
      'Site logistics, access, staging, and visible progress records',
      'Owners and contractors who need consistently named photo sets for project files',
    ],
    deliverables: [
      'Up to 15 edited progress photos per visit',
      'Repeatable, documented camera viewpoints',
      'Consistent file naming for easier comparison over time',
      '24–48-hour standard delivery after each shoot',
      'Recurring visits and video are quoted separately',
    ],
    process: [
      {
        title: 'Set the viewpoint plan',
        description:
          'Before the first visit, agree on the views that matter, site contacts, access rules, and any safety briefing requirements.',
      },
      {
        title: 'Document the site',
        description:
          'Each visit captures the agreed views, with positions and orientation recorded so later flights can repeat them as closely as conditions allow.',
      },
      {
        title: 'Receive a consistent photo set',
        description:
          'Edited photos are named and organized for straightforward comparison and sharing with the project team.',
      },
    ],
    limitations: [
      'Aerial imagery does not replace hands-on or code inspection, engineering assessment, or licensed surveying.',
      'Photos document visible conditions at the time of flight; concealed work and measurements are not verified.',
      'Repeat viewpoints depend on safe, legal flight conditions and may vary with weather, equipment, and site changes.',
    ],
    faqs: [
      {
        question: 'Can you capture the same views on every visit?',
        answer:
          'The viewpoint plan is documented after the first shoot and used as the reference for later visits. Exact alignment can vary with wind, obstacles, and changes on the site, but consistency is the goal.',
      },
      {
        question: 'Do these photos count as a construction inspection?',
        answer:
          'No. Aerial photos are visual documentation only. They do not replace hands-on or code inspection, engineering assessment, or licensed surveying.',
      },
      {
        question: 'How are recurring visits priced?',
        answer:
          'The Construction package starts at $399 for a single visit with up to 15 edited progress photos. Recurring schedules, travel, and video are priced separately in the written quote.',
      },
      {
        question: 'What do you need from our site team?',
        answer:
          'A site contact, access instructions, and any safety requirements. Flight timing is coordinated around active work, cranes, people, and other hazards.',
      },
    ],
  },
  {
    slug: 'inspection-support',
    quoteServiceId: 'inspection-support',
    seoTitle: 'Aerial Visual Documentation & Inspection Support | Orion Aerial Media',
    seoDescription:
      'Aerial visual site-condition documentation near Williamsport, PA. High-resolution photos and 4K video to support qualified professionals—not a substitute for inspection or engineering.',
    eyebrow: 'Aerial Visual Documentation',
    title: 'Aerial imagery to support visual site review',
    intro:
      'Orion Aerial Media captures high-resolution aerial photos and 4K video of visible roofs, façades, structures, and site conditions near Williamsport and North-Central Pennsylvania. The imagery can help qualified professionals review and communicate conditions from a useful vantage point.',
    bestFor: [
      'Contractors and property managers who need visual records of accessible and hard-to-see areas',
      'Project files that benefit from dated aerial photos and short video clips',
      'Teams that want site-context views before planning a closer, hands-on review',
    ],
    deliverables: [
      'Up to 15 edited aerial photos',
      'One 30–45-second 4K video clip',
      'Multiple elevations and site-context views',
      'High-resolution and web-ready files',
      'Travel is quoted separately',
    ],
    process: [
      {
        title: 'Define the visual scope',
        description:
          'Identify the structure or area to document, the views needed, and any known access or safety constraints.',
      },
      {
        title: 'Capture visible conditions',
        description:
          'The flight records the agreed elevations and context views. No destructive testing, measurements, or hands-on evaluation is performed.',
      },
      {
        title: 'Share the imagery',
        description:
          'Edited files are delivered for review by the property owner, contractor, inspector, or engineer responsible for the assessment.',
      },
    ],
    limitations: [
      'Aerial imagery does not replace hands-on or code inspection, engineering assessment, or licensed surveying.',
      'Only visible surfaces are photographed. Concealed conditions, structural capacity, and code compliance are not determined.',
      'A qualified professional should evaluate the imagery and decide whether closer access or testing is needed.',
    ],
    faqs: [
      {
        question: 'Is this a roof or structural inspection?',
        answer:
          'No. It is aerial visual documentation. It does not replace a hands-on or code inspection, an engineering assessment, or a licensed survey.',
      },
      {
        question: 'What can aerial photos show?',
        answer:
          'They can show visible roof surfaces, façades, drainage patterns, site context, and changes between visits. They cannot confirm concealed conditions, dimensions, or structural integrity.',
      },
      {
        question: 'Who should review the imagery?',
        answer:
          'A qualified contractor, inspector, or engineer should interpret the photos for their intended purpose. Orion Aerial Media supplies imagery and does not provide engineering or code-compliance opinions.',
      },
      {
        question: 'Can you fly close to a structure?',
        answer:
          'Flight distance depends on obstacles, people, property conditions, and FAA requirements. The pilot determines a safe flight path and may decline views that cannot be captured safely or legally.',
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}