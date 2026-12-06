export type GalleryCategory =
  | 'All'
  | 'Photography'
  | 'Art & Painting'
  | 'Travel'
  | 'Architecture & Inspiration';

export interface ArchiveEntry {
  id: string;
  index: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  medium: string;
  caption: string;
  year: string;
  accent: string;
}

export const PERSONAL_INFO = {
  name: 'RHYDDHE',
  origin: 'Bangladesh',
  birthday: '14th July',
  heroEyebrow: "HEY, I'M",
  heroTitle: 'RHYDDHE.',
  heroSubtitle: 'A creative mind. A curious soul. A dreamer beyond boundaries.',
  intro:
    "Hey, I'm RHYDDHE. A guy from Bangladesh with a creative mind, curious soul, and dreams bigger than boundaries.",
  status: 'Exploring · Creating · Dreaming',
  coordinates: '23.8103° N, 90.4125° E',
  philosophyPlaceholder: 'My philosophy is still being written...',
  contact: {
    email: 'hello@rhyddhe.example',
    location: 'Bangladesh',
    socials: [
      { label: 'Instagram', handle: '@rhyddhe.placeholder', href: '#contact' },
      { label: 'Behance', handle: 'behance.net/rhyddhe', href: '#contact' },
      { label: 'LinkedIn', handle: 'linkedin.com/in/rhyddhe', href: '#contact' },
      { label: 'YouTube', handle: 'youtube.com/@rhyddhe', href: '#contact' },
    ],
  },
};

export const HOBBIES = [
  {
    id: 'painting',
    index: '01',
    title: 'Painting',
    subtitle: 'Art, Colours & Self-Expression',
    description:
      'Where thoughts dissolve into pigment and texture. Painting is my quietest dialogue—layering warm ochres, burnt terracotta, and raw canvas to give shape to feelings words cannot hold.',
    tag: 'Canvas & Pigment',
    motif: 'palette',
  },
  {
    id: 'travelling',
    index: '02',
    title: 'Travelling',
    subtitle: 'Discovering New Places & Perspectives',
    description:
      'Every journey resets my sense of scale. From misty riverbanks and green hills to unfamiliar streets, travelling teaches me how light, culture, and landscape shape the human story.',
    tag: 'Horizons & Motion',
    motif: 'horizon',
  },
  {
    id: 'music',
    index: '03',
    title: 'Music',
    subtitle: 'Playing Guitar & Expressing Emotion',
    description:
      'Six strings, resonant wood, and unhurried afternoons. Playing the guitar is how I slow down time—turning everyday moods into melodies and rhythm.',
    tag: 'Acoustic Resonance',
    motif: 'strings',
  },
  {
    id: 'photography',
    index: '04',
    title: 'Photography',
    subtitle: 'Capturing Moments, Memories & Light',
    description:
      'Framing fleeting geometry before it disappears. Photography trains my eye to notice the poetry in ordinary shadows, candid expressions, and architectural lines.',
    tag: '35mm & Frame',
    motif: 'aperture',
  },
] as const;

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: 'g-1',
    index: '01',
    title: 'Golden Hour Silhouette',
    category: 'Photography',
    medium: '35mm Light Study',
    caption: 'Warm afternoon light and architectural shadow play.',
    year: '2026',
    accent: '#C85A32',
  },
  {
    id: 'g-2',
    index: '02',
    title: 'Terracotta & Ochre Study',
    category: 'Art & Painting',
    medium: 'Pigment on Linen',
    caption: 'Impasto brushwork exploring warmth, texture, and contrast.',
    year: '2026',
    accent: '#A24321',
  },
  {
    id: 'g-3',
    index: '03',
    title: 'Misty Riverbanks',
    category: 'Travel',
    medium: 'Field Observation',
    caption: 'Early morning mist drifting across green hills and calm water.',
    year: '2025',
    accent: '#4A3B32',
  },
  {
    id: 'g-4',
    index: '04',
    title: 'Timber & Concrete Pavilion',
    category: 'Architecture & Inspiration',
    medium: 'Spatial Concept',
    caption: 'Minimalist structural geometry and natural daylight.',
    year: '2026',
    accent: '#1C1B19',
  },
  {
    id: 'g-5',
    index: '05',
    title: 'Afternoon Resonance',
    category: 'Photography',
    medium: 'Shadow & Form',
    caption: 'Acoustic warmth against textured ivory plaster.',
    year: '2025',
    accent: '#C85A32',
  },
  {
    id: 'g-6',
    index: '06',
    title: 'Rangefinder & Sketchbook',
    category: 'Architecture & Inspiration',
    medium: 'Drafting & Lens',
    caption: 'Tools of observation: 35mm framing and drafting paper.',
    year: '2026',
    accent: '#6B665E',
  },
];
