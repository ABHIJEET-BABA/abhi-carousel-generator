import type {Metadata} from 'next';
import { Inter, Playfair_Display, JetBrains_Mono, Montserrat, Comfortaa } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  weight: ['300', '400', '500', '600', '800'],
});

const comfortaa = Comfortaa({
  subsets: ['latin'],
  variable: '--font-comfortaa',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Numyst AI | Premium Perfume Carousel Generator',
  description: 'AI-powered Instagram carousel generator for Numyst luxury perfume campaigns, equipped with intelligent bottle analysis and Dior/Tom Ford editorial styles.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable} ${montserrat.variable} ${comfortaa.variable}`}>
      <body suppressHydrationWarning className="bg-[#050505] text-[#F3F4F6] min-h-screen selection:bg-amber-500/20 selection:text-amber-300 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
