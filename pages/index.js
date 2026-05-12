import { useState, useEffect } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';

import Navbar from '../components/Navbar';
import HeroSection from '../components/sections/HeroSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import MenuSection from '../components/sections/MenuSection';
import GallerySection from '../components/sections/GallerySection';
import SignatureDrinkSection from '../components/sections/SignatureDrinkSection';
import TestimonialSection from '../components/sections/TestimonialSection';
import LocationSection from '../components/sections/LocationSection';
import Footer from '../components/Footer';
import ScrollProgress from '../components/ScrollProgress';

// Dynamic imports (client-side only)
const LoadingScreen = dynamic(() => import('../components/LoadingScreen'), { ssr: false });
const CustomCursor = dynamic(() => import('../components/CustomCursor'), { ssr: false });
const AmbientSound = dynamic(() => import('../components/AmbientSound'), { ssr: false });

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  // Lenis smooth scroll
  useEffect(() => {
    let lenis;
    const initLenis = async () => {
      try {
        const Lenis = (await import('@studio-freight/lenis')).default;
        lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          direction: 'vertical',
          smooth: true,
        });

        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      } catch (e) {
        // Lenis not available, fallback to native
      }
    };

    if (loaded) {
      initLenis();
    }

    return () => {
      if (lenis) lenis.destroy();
    };
  }, [loaded]);

  return (
    <>
      <Head>
        <title>MR. LIKE — Coffee & Space · Yogyakarta</title>
        <meta name="description" content="MR. LIKE Coffee & Space — Urban garden café di tengah kota Jogja. Tempat nongkrong cozy, kopi susu premium, open 08.00-24.00." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="MR. LIKE Coffee & Space" />
        <meta property="og:description" content="Where Coffee Meets Comfort — Cozy urban garden café di Yogyakarta" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {loaded && (
        <>
          <CustomCursor />
          <ScrollProgress />
          <div className="noise-overlay" />
          <AmbientSound />
          <Navbar />

          <main>
            <HeroSection />
            <ExperienceSection />
            <MenuSection />
            <SignatureDrinkSection />
            <GallerySection />
            <TestimonialSection />
            <LocationSection />
          </main>

          <Footer />
        </>
      )}
    </>
  );
}
