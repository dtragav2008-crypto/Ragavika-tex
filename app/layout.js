import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Ragavika Textiles – Precision Yarn Dyeing & Textile Processing',
  description: 'Ragavika Textiles delivers premium yarn dyeing services, color matching, bulk textile processing, and quality finishing with unmatched precision and reliability.',
  keywords: 'yarn dyeing, textile processing, color matching, bulk dyeing, textile services, Ragavika Textiles',
  openGraph: {
    title: 'Ragavika Textiles – Precision Yarn Dyeing & Textile Processing',
    description: 'Premium yarn dyeing and textile processing excellence.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
