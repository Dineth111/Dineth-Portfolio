import { portfolioData } from '@/data/portfolio';

export function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: portfolioData.personal.name,
    alternateName: portfolioData.personal.fullName,
    url: 'https://dineth-sanjula.vercel.app',
    image: 'https://dineth-sanjula.vercel.app/profile.jpg',
    jobTitle: portfolioData.personal.title,
    worksFor: {
      '@type': 'Organization',
      name: portfolioData.personal.currentCompany,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: portfolioData.personal.educationInstitution,
    },
    description: portfolioData.personal.bio,
    address: {
      '@type': 'PostalAddress',
      addressLocality: portfolioData.personal.location,
      addressCountry: 'LK',
    },
    sameAs: [
      portfolioData.personal.github,
      portfolioData.personal.linkedin,
      'https://dineth-sanjula.vercel.app',
    ],
    knowsAbout: [
      'React',
      'Next.js',
      'React Native',
      'Kotlin',
      'TypeScript',
      'Full Stack Development',
      'Node.js',
      'Java',
      'Spring Boot',
      'MongoDB',
      'Mobile App Development',
      'UI/UX Design',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
