// ─── Site Content Data ────────────────────────────────────────────────────────

export const siteContent = {
  studio: {
    name: 'Lumina Interiors',
    tagline: 'Where Light Meets Design',
    email: 'hello@luminainteriors.com',
    phone: '+1 (310) 555-0192',
    address: '247 Westwood Boulevard, Suite 400\nLos Angeles, CA 90024',
    instagram: 'https://instagram.com/luminainteriors',
    pinterest: 'https://pinterest.com/luminainteriors',
    facebook: 'https://facebook.com/luminainteriors',
    linkedin: 'https://linkedin.com/company/luminainteriors',
  },

  hero: {
    heading: 'Spaces That Tell\nYour Story',
    subheading:
      'Bespoke interior design for refined residential and commercial environments. We craft spaces where beauty, function, and feeling converge.',
    cta: 'Explore Our Work',
  },

  about: {
    label: 'About the Studio',
    heading: 'Design As a\nForm of Living',
    paragraphs: [
      'Founded in 2012, Lumina Interiors has become synonymous with quiet luxury — an approach to design that prioritizes atmosphere over excess. Our studio blends classical sensibilities with a modern eye, always in service of the people who inhabit each space.',
      'We believe great design is invisible. It's the way a room makes you feel before you notice any single detail — the quality of light, the softness of materials, the way proportions create calm. Every project begins with listening.',
    ],
    cta: 'Our Philosophy',
    ctaHref: '#about',
  },

  services: [
    {
      image: '/images/service-residential.jpg',
      title: 'Residential Design',
      description:
        'From single rooms to complete residences, we create homes that reflect the authentic character of those who live within them. Each project is a deeply personal collaboration.',
      ctaText: 'Learn More',
      ctaHref: '#services',
    },
    {
      image: '/images/service-commercial.jpg',
      title: 'Commercial Interiors',
      description:
        'Offices, boutiques, hospitality venues — we design commercial environments that communicate brand identity while fostering productivity, wellbeing, and lasting impressions.',
      ctaText: 'Learn More',
      ctaHref: '#services',
    },
  ],

  process: {
    label: 'Our Process',
    heading: 'Three Steps to\nYour Vision',
    description:
      'A refined methodology built over a decade of practice. We guide every client through three thoughtful phases, ensuring clarity and confidence at every stage.',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        description:
          'We begin with an immersive conversation — exploring your lifestyle, preferences, and aspirations. Site visits and material sourcing follow.',
      },
      {
        number: '02',
        title: 'Design',
        description:
          'Detailed concept boards, 3D renderings, and curated material palettes bring your vision to life before a single decision is finalized.',
      },
      {
        number: '03',
        title: 'Realization',
        description:
          'Our project managers oversee every detail of installation, ensuring the final result matches the vision with precision and care.',
      },
    ],
  },

  projects: [
    {
      image: '/images/project-hargrove.jpg',
      title: 'The Hargrove Residence',
      category: 'Residential',
    },
    {
      image: '/images/project-meridian.jpg',
      title: 'Meridian Office Suites',
      category: 'Commercial',
    },
    {
      image: '/images/project-chen.jpg',
      title: 'Chen Family Home',
      category: 'Residential',
    },
  ],

  beforeAfter: {
    label: 'Transformation',
    heading: 'The Power of\nConsidered Design',
    description:
      'Drag the divider to reveal the transformation. The Hargrove living room — from dated and compartmentalized to airy, luminous, and deeply personal.',
    beforeImage: '/images/before-hargrove.jpg',
    afterImage: '/images/after-hargrove.jpg',
    caption: 'Hargrove Residence — Living Room Transformation, 2024',
  },

  testimonials: [
    {
      quote:
        'Working with Lumina felt less like hiring a design firm and more like finding someone who could finally translate what we\'d always imagined but never knew how to express.',
      name: 'Sarah & James Hargrove',
      project: 'Residential — Bel Air',
    },
    {
      quote:
        'The office transformation exceeded every expectation. Our team feels genuinely inspired by the space, and clients consistently comment on the atmosphere the moment they walk in.',
      name: 'Marcus Chen',
      project: 'Commercial — Meridian Group',
    },
    {
      quote:
        'Every detail was considered — from the morning light on the east wall to the acoustic quality of the library. This is what it means to truly listen to a client.',
      name: 'Isabelle Fontaine',
      project: 'Residential — Malibu',
    },
  ],

  faq: [
    {
      question: 'What is your typical project timeline?',
      answer:
        'Most residential projects take between three and eight months from initial consultation to final installation, depending on scope and the complexity of custom fabrication. Commercial projects vary significantly — a boutique office fit-out might take four months, while a full hotel renovation could span eighteen months or more. During our discovery phase, we provide a detailed timeline tailored to your specific project.',
    },
    {
      question: 'Do you work with clients outside of Los Angeles?',
      answer:
        'Yes. While our studio is based in Los Angeles, we have completed projects across North America and in select international markets. For out-of-area projects, we structure our process around intensive site visit phases with detailed documentation, and work closely with trusted local contractors and installers in each market.',
    },
    {
      question: 'How is your fee structure determined?',
      answer:
        'We offer two primary fee structures: a flat design fee for clearly scoped projects, and a percentage-of-budget model for larger or more complex work. Both are discussed transparently during our initial consultation. We believe clear financial alignment is the foundation of a productive working relationship.',
    },
    {
      question: 'Can you work with our existing furniture and pieces?',
      answer:
        "Absolutely. Many of our most beautiful projects are built around cherished existing pieces — a family heirloom, a collected artwork, a beloved sofa. We treat what you already have as the starting point for the conversation, not an obstacle to design. Integrating meaningful objects is part of what makes a space genuinely yours.",
    },
    {
      question: 'What makes Lumina Interiors different from other studios?',
      answer:
        "We are a deliberately small studio. We limit our active project roster so that every client receives the principal designer's direct attention throughout the entire process — from initial concept to final styling. We don't hand projects off to junior staff. The person you meet at the outset is the person who designs your space.",
    },
  ],

  contact: {
    label: 'Get in Touch',
    heading: 'Begin Your\nDesign Journey',
    description:
      'We welcome enquiries for residential and commercial projects of all scales. Our studio typically responds within one business day.',
    studioInfo: {
      heading: 'Visit the Studio',
      address: '247 Westwood Boulevard, Suite 400\nLos Angeles, CA 90024',
      phone: '+1 (310) 555-0192',
      email: 'hello@luminainteriors.com',
      hours: 'Monday – Friday, 9:00am – 6:00pm PST',
    },
    projectTypes: [
      { value: 'residential', label: 'Residential Design' },
      { value: 'commercial', label: 'Commercial Design' },
      { value: 'consultation', label: 'Initial Consultation' },
      { value: 'renovation', label: 'Full Renovation' },
      { value: 'staging', label: 'Staging & Styling' },
      { value: 'other', label: 'Other Enquiry' },
    ],
  },

  footer: {
    links: [
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Projects', href: '#projects' },
      { label: 'Process', href: '#process' },
      { label: 'Journal', href: '#journal' },
      { label: 'Contact', href: '#contact' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Use', href: '#' },
    ],
    copyright: `© ${new Date().getFullYear()} Lumina Interiors. All rights reserved.`,
  },
}
