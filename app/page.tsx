import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Offerings from '@/components/Offerings';
import FeaturedProducts from '@/components/FeaturedProducts';
import Testimonials from '@/components/Testimonials';
import CtaBanner from '@/components/CtaBanner';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      {/* <Marquee /> */}
      <FeaturedProducts />
      <Offerings />
      <Testimonials />
      <CtaBanner />
      <Footer />
    </>
  );
}
