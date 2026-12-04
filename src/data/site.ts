// Edit this file (or ask Claude) to update the whole site.
export const site = {
  name: 'Aaron Lacey',
  role: 'Growth Architect',
  company: 'Fidelity National Financial',
  tagline: 'I help real estate professionals build smarter, more predictable businesses.',
  description:
    'Aaron Lacey is a Growth Architect at Fidelity National Financial, helping real estate agents, teams and brokers grow through strategy, marketing and technology.',
  bio: [
    'I’m a Growth Architect at Fidelity National Financial. I sit down with real estate professionals, learn how their business actually runs, and help them build a clear plan to grow it.',
    'My focus is the intersection of marketing, technology and AI: how agents get found, how they follow up, and how they turn attention into trust.',
    'I’m a teacher at heart. I believe the best growth comes from clarity first, then simple systems, then consistent action.',
  ],
  calendly: 'https://calendly.com/aaronlacey',
  // The "Connect" buttons open the form pop-up (or this page if JavaScript is off).
  connect: '/connect/',
  // Submissions are sent to the Google Form below, so responses keep landing in its spreadsheet.
  form: {
    // Paste your Formspree address here (looks like https://formspree.io/f/abcdwxyz) to switch it on.
    // While empty, the form sends only to the Google Form spreadsheet below.
    formspree: 'https://formspree.io/f/xdeznjzp',
    // When true, each submission is also copied into the Google Form spreadsheet.
    alsoGoogleSheet: true,
    action: 'https://docs.google.com/forms/d/e/1FAIpQLSc0bQ1X6JX5YWbp0kBKV6cS6Xw_TPipsWa9F5KEvPxO-4yCqQ/formResponse',
    entries: {
      name: 'entry.1267207076',
      brokerage: 'entry.515934773',
      city: 'entry.545188928',
      phone: 'entry.142743080',
      interest: 'entry.1970583669',
      notes: 'entry.347175069',
    },
    interests: ['Strategy Session', 'Speaking/Training'],
  },
  socials: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/aaronlacey/', icon: 'linkedin' },
    { name: 'Instagram', url: 'https://www.instagram.com/aaronzonan', icon: 'instagram' },
    { name: 'YouTube', url: 'https://www.youtube.com/@aaronlacey', icon: 'youtube' },
    { name: 'Facebook', url: 'https://www.facebook.com/aaronlacey', icon: 'facebook' },
  ],
  services: [
    { title: 'Growth Blueprint', icon: 'compass', text: 'A clear, personalized plan that shows where your business can grow and what to do first.' },
    { title: 'Marketing & AI Visibility', icon: 'spark', text: 'Be found on Google, social and in AI search, with a brand that reflects who you are.' },
    { title: 'Systems & Technology', icon: 'gear', text: 'Simple tools and workflows that save time and keep you following up consistently.' },
    { title: 'Speaking & Training', icon: 'mic', text: 'Practical talks and workshops for offices, teams and industry events.' },
  ],
  // Add one entry per engagement. Newest first.
  speakingHighlights: 'https://www.instagram.com/stories/highlights/17909554106469427/',
  talks: [
    {
      title: 'What the Heck Is a Growth Architect?',
      event: 'Star Worldwide Networks (podcast)',
      date: '2026',
      type: 'Podcast guest',
      url: 'https://starworldwidenetworks.com/episodes/what-the-heck-is-a-growth-architect-meet-aaron-lacey-growth-architect-fidelity-national-financial',
    },
  ],
};
