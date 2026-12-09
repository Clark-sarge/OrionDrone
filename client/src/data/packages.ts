export type PackageId = 'real-estate' | 'construction' | 'commercial';

export interface Package {
  id: PackageId;
  name: string;
  shortName: string;
  price: string;
  description: string;
  deliverables: string[];
  popular?: boolean;
}

export const packages: Package[] = [
  {
    id: 'real-estate',
    name: 'Real Estate Drone Photography',
    shortName: 'Real Estate',
    price: 'Starting at $299',
    description:
      'Aerial listing photos for one property, planned around the home, lot, and nearby context.',
    deliverables: [
      'Up to 10 edited aerial photos',
      'One property, up to 60 minutes on site',
      'High-resolution and web/MLS-ready files',
      '24–48-hour standard delivery',
      'Travel and video quoted separately',
    ],
    popular: true,
  },
  {
    id: 'construction',
    name: 'Construction Progress Documentation',
    shortName: 'Construction',
    price: 'Starting at $399',
    description:
      'Repeatable aerial photo sets that help project teams see site conditions and progress over time.',
    deliverables: [
      'Up to 15 edited progress photos',
      'Repeatable, documented viewpoints',
      'Aerial site overviews',
      'Visual site-condition documentation',
      'Consistent file naming',
      '24–48-hour standard delivery',
      'Recurring visits and video quoted separately',
    ],
  },
  {
    id: 'commercial',
    name: 'Commercial Property Media',
    shortName: 'Commercial',
    price: 'Starting at $499',
    description:
      'Aerial stills and a short video clip for commercial properties, facilities, and marketing use.',
    deliverables: [
      'Up to 15 edited aerial photos',
      'One 30–45-second 4K video clip',
      'Multiple elevations and site-context views',
      'High-resolution and web-ready files',
      'Travel quoted separately',
    ],
  },
];

export const packageNotes = [
  'Final scope, travel, scheduling, usage, weather rescheduling, and revisions are confirmed in your written quote.',
  'Raw/unedited files and additional revisions are not included unless listed in your written quote.',
];

export const serviceTypeLabels: Record<string, string> = {
  'real-estate': 'Real Estate Photography',
  construction: 'Construction Documentation',
  commercial: 'Commercial Properties',
  'inspection-support': 'Inspection / Engineering Visual Documentation',
  custom: 'Custom Project',
};

export function getPackage(id: string) {
  return packages.find((pkg) => pkg.id === id);
}

export function isServiceType(id: string) {
  return Object.prototype.hasOwnProperty.call(serviceTypeLabels, id);
}

export function getServiceTypeLabel(id: string) {
  return isServiceType(id) ? serviceTypeLabels[id] : '';
}