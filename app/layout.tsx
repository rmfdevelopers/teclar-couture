import './globals.css';
import { Cormorant_Garamond, Outfit } from 'next/font/google';
const h = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-h' });
const b = Outfit({ subsets: ['latin'], variable: '--font-b' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${h.variable} ${b.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}