import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { MotionProvider } from '@/components/providers/MotionProvider';
import { BootScreen } from '@/components/layout/BootScreen';
import { METADATA, SITE_URL } from '@/lib/constants';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(METADATA.title ? SITE_URL : SITE_URL), // Using SITE_URL directly might cause issues if not a valid URL, but we have it as 'https://shyamsundhar.dev'
  title: {
    default: METADATA.title,
    template: `%s | Shyam Sundhar J`,
  },
  description: METADATA.description,
  keywords: METADATA.keywords as unknown as string[],
  authors: [{ name: 'Shyam Sundhar J' }],
  creator: 'Shyam Sundhar J',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: METADATA.title,
    description: METADATA.description,
    siteName: 'Shyam Sundhar J — Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: METADATA.title,
    description: METADATA.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-bg text-text antialiased overflow-x-hidden">
        <MotionProvider>
          <BootScreen>{children}</BootScreen>
        </MotionProvider>
      </body>
    </html>
  );
}
