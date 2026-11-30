import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { LenisProvider } from '@/components/LenisProvider';
import { JsonLd } from '@/components/JsonLd';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://dineth-sanjula.vercel.app'),
  title: {
    default: 'Dineth Sanjula — Associate Software Engineer & Full-Stack Developer',
    template: '%s — Dineth Sanjula',
  },
  description:
    'Portfolio of Dineth Sanjula Weerakkody — Associate Software Engineer at Raxwo Pvt Ltd & IT undergraduate at SLIIT building MERN ERP systems, mobile apps, and AI tools.',
  keywords: [
    'Dineth Sanjula',
    'Dineth Sanjula Weerakkody',
    'Software Developer Sri Lanka',
    'React Native Developer',
    'Next.js Developer',
    'Full Stack Engineer',
    'Kotlin Android Developer',
    'MERN Stack Developer',
    'SLIIT Kandy',
    'AASL IT Division',
  ],
  authors: [{ name: 'Dineth Sanjula', url: 'https://dineth-sanjula.vercel.app' }],
  creator: 'Dineth Sanjula',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://dineth-sanjula.vercel.app',
    title: 'Dineth Sanjula — Software Developer & IT Project Manager',
    description:
      'Selected projects, experience, and verified credentials of Dineth Sanjula Weerakkody.',
    siteName: 'Dineth Sanjula',
    images: [
      {
        url: '/profile.jpg',
        width: 800,
        height: 800,
        alt: 'Dineth Sanjula',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dineth Sanjula — Software Developer',
    description:
      'IT undergraduate and software developer specializing in web, mobile, and AI applications.',
    images: ['/profile.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF9F6' },
    { media: '(prefers-color-scheme: dark)', color: '#111110' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="font-sans antialiased bg-paper text-ink min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <LenisProvider>{children}</LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
