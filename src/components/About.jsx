import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const headingRef = useRef(null);
  const paraRef = useRef(null);

  useEffect(() => {
    // Initial states
    gsap.set([headingRef.current, paraRef.current], { opacity: 0, y: 50 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    // Text animation (staggered)
    tl.to(headingRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
      .to(paraRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.4");
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen bg-[#e6d59b] flex flex-col items-center justify-center p-6 overflow-hidden"
    >
      {/* About text */}
      <div className="text-center max-w-xl mt-6">
        <h2
          ref={headingRef}
          className="text-3xl md:text-5xl font-bold text-[#5c4931] mb-4"
        >
          Crafted with Care, Made for You
        </h2>
        <p
          ref={paraRef}
          className="text-lg text-[#6a5d44] leading-relaxed"
        >
          Each crochet piece is a little work of art — patiently woven, 
          infused with warmth, and inspired by nature’s beauty. From 
          vibrant sunflowers to cozy keepsakes, every creation is made 
          to bring a smile to your heart.
        </p>
      </div>
    </section>
  );
}
