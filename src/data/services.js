/**
 * Illustration services, shown on /work-with-me and in the homepage "work with me" band.
 * `slug` is also the value of the contact form's "What's this about?" dropdown,
 * so /contactPage?topic=<slug> opens the form with that service already selected.
 * `samples` are existing sketches that show the kind of work (one image, or three for a series).
 * `art` (optional) is dedicated service art; the card shows it instead of the samples.
 */
export const services = [
  {
    slug: 'idea-visuals',
    title: 'Visuals for your ideas',
    short: 'One idea, one sketch — for your post, article, or newsletter.',
    body: 'You have an idea worth sharing; I turn it into a single sketch that makes it easy to grasp and hard to forget.',
    goodFor: ['Social posts', 'Articles', 'Newsletters'],
    samples: ['/sketches/naming-a-phenomenon-gives-us-power-over-it-sketch.webp'],
    sampleAlt: 'Naming gives power — a scary unknown shape next to a creature caught in a ball',
    art: '/art/service-idea-visuals.webp',
    artAlt: 'Your ideas… visualized — a jumbled pile of building blocks, then the same blocks stacked into a tower',
  },
  {
    slug: 'presentation-visuals',
    title: 'Presentation & talk visuals',
    short: 'Visual metaphors for your keynote, workshop, or pitch deck.',
    body: 'A set of visuals for your talk, so your slides show the idea instead of listing it — and your audience leaves remembering it.',
    goodFor: ['Keynotes', 'Workshops', 'Pitch decks'],
    samples: ['/sketches/insight-collection-sketch.webp'],
    sampleAlt: 'Capture — a magnet pulling in a book, a page of notes, and a microphone',
    art: '/art/service-presentation-visuals.webp',
    artAlt: 'A speaker presenting a shining diamond on a projector screen to a seated audience',
  },
  {
    slug: 'book-illustrations',
    title: 'Book illustrations',
    short: 'Chapter openers and concept illustrations for non-fiction books.',
    body: "Illustrations that carry your book's ideas rather than just decorate the page — from chapter openers to the key concepts readers come back to.",
    goodFor: ['Chapter openers', 'Concept illustrations', 'Diagrams'],
    samples: ['/sketches/grit-book-sketch.webp'],
    sampleAlt: 'Without grit, with grit — two figures digging, only one reaching the diamond',
    art: '/art/service-book-illustrations.webp',
    artAlt: 'Atomic Habits — daily progress as a few small steps, yearly results as a figure at the top of a mountain, reached by a staircase that curves steeply upward',
  },
  {
    slug: 'custom-work',
    title: 'Custom work',
    short: 'Flyers, posters, CVs, ads — the odd requests welcome.',
    body: "Have a different direction in mind? A flyer, a poster, a CV that stands out — tell me about it and we'll see how drawing can help.",
    goodFor: ['Flyers', 'Posters', 'CVs', 'Ads'],
    // Placeholder art: a mix of sketches until this service gets its own drawing
    samples: [
      '/sketches/momentum-is-movement-that-builds-self-reinforcing-forward-action-sketch.webp',
      '/sketches/people-are-the-most-valuable-organizational-resource-sketch.webp',
      '/sketches/always-be-a-kid-sketch.webp',
    ],
    sampleAlt: 'A mix of three hand-drawn sketches',
  },
];

/** Dropdown value for an enquiry that hasn't picked a service yet (the general "work with me" buttons). */
export const GENERAL_PROJECT = { slug: 'visuals-project', title: "A visuals project (not sure which kind yet)" };

export const contactHref = (slug = GENERAL_PROJECT.slug) => `/contactPage?topic=${slug}`;
