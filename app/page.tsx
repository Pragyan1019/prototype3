import CaseStudies from '@/components/CaseStudies';
import Footer from '@/components/Footer';
import Hero, { Header } from '@/components/Hero';
import Product from '@/components/Product';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';

export default function Home() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Services />
        <CaseStudies />
        <Product />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
