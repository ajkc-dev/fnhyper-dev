import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import Products from '@/components/landing/products';
import Testimonials from '@/components/landing/testimonials';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Products />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
