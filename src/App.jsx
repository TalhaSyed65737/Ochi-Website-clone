import React, { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Marquee from './components/Marquee';
import About from './components/About';
import Eyes from './components/Eyes';
import Featured from './components/Featured';
import Cards from './components/Cards';
import Footer from './components/Footer';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

function App() {
  // 1. Create a Ref to hold a reference to the DOM element
  const scrollRef = useRef(null);

  useEffect(() => {
    // 2. Access the current DOM element via the Ref
    const container = scrollRef.current;
    
    if (!container) {
        console.error("Locomotive Scroll container ref is null.");
        return;
    }

    console.log('Container found via Ref:', !!container);
    
    const scroll = new LocomotiveScroll({
      // Pass the container Ref's current value as the 'el'
      el: container, 
      smooth: true,
      multiplier: 1, // You can adjust this for scroll sensitivity
      lerp: 0.1,    // You can adjust this for smoothing intensity
    });

    console.log('Locomotive Scroll initialized:', scroll);

    // 3. Cleanup function: destroy the instance when the component unmounts
    return () => {
      // Check if the scroll instance exists before destroying
      if (scroll) {
        scroll.destroy();
      }
    };
  // The dependency array is empty because we only want this to run once on mount
  }, []); 

  return (
    <div 
      // 4. Attach the Ref to the main scroll container DIV
      ref={scrollRef} 
      className='w-full min-h-screen text-white bg-zinc-900'
      data-scroll-container
    >
      <Navbar />
      <LandingPage />
      <Marquee />
      <About />
      <Eyes />
      <Featured />
      <Cards />
      <Footer />
    </div>
  );
}

export default App;