export interface LegalPageMeta {
  path: string;
  title: string;
  description: string;
  intro: string;
}

export const legalPageMeta = {
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    description:
      'How Orion Aerial Media handles information submitted through the quote request form and website.',
    intro:
      'This page explains what information the Orion Aerial Media website collects, why it is used, and how to contact the business about it.',
  },
  terms: {
    path: '/terms-of-service',
    title: 'Terms of Service',
    description:
      'Project terms for Orion Aerial Media aerial photography and video, including quotes, scheduling, deliverables, and documentation limits.',
    intro:
      'These terms describe the general basis for aerial photography and video projects with Orion Aerial Media. The written quote for a specific project controls its scope.',
  },
  licensing: {
    path: '/licensing-info',
    title: 'Licensing & Aerial Documentation',
    description:
      'FAA Part 107 licensing information for Orion Aerial Media and the limits of aerial visual documentation.',
    intro:
      'This page explains the remote pilot credential used for Orion Aerial Media flights and what aerial imagery can—and cannot—document.',
  },
} satisfies Record<string, LegalPageMeta>;

export const legalPageRoutes = Object.values(legalPageMeta);