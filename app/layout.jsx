import { Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { LenisProvider } from '@/components/LenisProvider';
import { ScrollProgress } from '@/components/ScrollProgress';
import { CustomCursor } from '@/components/CustomCursor';
import { JsonLd } from '@/components/JsonLd';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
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
    default: 'Dineth Sanjula | Software Developer & Project Manager',
    template: '%s | Dineth Sanjula',
  },
  description:
    'Portfolio of Dineth Sanjula (Weerakkody) — IT Undergraduate & Software Developer specializing in modern web and mobile applications (React, Next.js, React Native, Kotlin, Spring Boot, MERN).',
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
    title: 'Dineth Sanjula | Software Developer & Project Manager',
    description:
      'Explore projects, engineering capabilities, and portfolio works by Dineth Sanjula.',
    siteName: 'Dineth Sanjula Portfolio',
    images: [
      {
        url: '/profile.jpg',
        width: 800,
        height: 800,
        alt: 'Dineth Sanjula - Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dineth Sanjula | Software Developer',
    description:
      'IT Undergraduate & Software Developer specializing in modern web and mobile applications.',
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
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${jetbrainsMono.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body className="font-outfit antialiased bg-slate-50 text-slate-900 dark:bg-[#020617] dark:text-slate-100 min-h-screen transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true}>
          <LenisProvider>
            <ScrollProgress />
            <CustomCursor />
            {children}
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
