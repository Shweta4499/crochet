import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import sunflowerImg from "../assets/sunflower.png";
import handImg from "../assets/hand.png";

gsap.registerPlugin(ScrollTrigger);

export default function HeroAbout() {
  const containerRef = useRef(null);
  const sunflowerRef = useRef(null);
  const handRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const headingRef = useRef(null);
  const paraRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        let { isDesktop, isMobile } = context.conditions;

        
        gsap.set(sunflowerRef.current, {
          xPercent: -50,
          yPercent: -50,
          top: "50%",
          left: "50%",
          position: "absolute",
          zIndex: 10,
          transformOrigin: "center center",
        });

        
        gsap.to(sunflowerRef.current, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
          x: isDesktop ? 450 : 0, // diagonal vs straight down
          y: isDesktop ? 650 : 900,
          scale: isDesktop ? 0.6 : 0.2,
          rotation: 180,
        });
      }
    );

    // 📝 Hero text animation
    const tlHero = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "bottom top",
        scrub: true,
      },
    });

    tlHero.fromTo(line1Ref.current, { x: 170, opacity: 1 }, { x: -250, opacity: 0 });
    tlHero.fromTo(line2Ref.current, { x: -150, opacity: 1 }, { x: 250, opacity: 0 }, "<");

    // ✋ About section animations
    gsap.set(handRef.current, { x: 150, opacity: 0, rotate: 40 });
    gsap.set([headingRef.current, paraRef.current], { opacity: 0, y: 50 });

    const tlAbout = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    tlAbout.to(handRef.current, {
      x: 0,
      opacity: 1,
      rotate: 0,
      duration: 1.2,
      ease: "power3.out",
    })
      .to(
        headingRef.current,
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.6"
      )
      .to(
        paraRef.current,
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      );

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="bg-[#e6d59b] overflow-hidden">
      {/* HERO */}
      <section id="hero" className="relative w-full min-h-screen">
        {/* Sunflower */}
        <img
          ref={sunflowerRef}
          src={sunflowerImg}
          alt="Sunflower"
          className="max-w-xs md:max-w-md lg:max-w-lg pointer-events-none select-none opacity-80"
          style={{ willChange: "transform" }}
        />

        {/* Centered Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[50%] text-center z-20">
          <h1
            ref={line1Ref}
            className="text-4xl md:text-6xl font-bold uppercase text-[rgb(232,232,226)] whitespace-nowrap"
          >
            HANDMADE WITH LOVE
          </h1>
          <h1
            ref={line2Ref}
            className="text-4xl md:text-6xl font-bold uppercase text-[rgb(239,233,229)] whitespace-nowrap"
          >
            UNIQUE CROCHET GOODIES
          </h1>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="relative min-h-screen flex flex-col items-center justify-center p-6"
      >
        {/* Hand fixed on right side */}
        <img
          ref={handRef}
          src={handImg}
          alt="Hand holding sunflower"
          className="w-64 md:w-80 pointer-events-none select-none absolute right-10 bottom-20 z-30"
        />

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
    </div>
  );
}
