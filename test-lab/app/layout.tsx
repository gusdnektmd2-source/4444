import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: { default: '테스트연구소 | 가볍게 즐기는 심리·재미 테스트', template: '%s | 테스트연구소' },
  description: '사투리, 꼰대력, 연애 유형, 눈치력 테스트를 가볍게 즐겨보세요.',
  metadataBase: new URL('https://example.com')
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body><Header /><main className="main">{children}</main><Footer /></body></html>;
}
