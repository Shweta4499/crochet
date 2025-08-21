import React, { useState, useEffect } from "react";

const products = [
  { id: 1, name: "Sunflower Crochet Bag", price: "₹1200", imgSrc: "/assets/flowers/1.png" },
  { id: 2, name: "Crochet Flower Bouquet", price: "₹800", imgSrc: "/assets/flowers/2.png" },
  { id: 3, name: "Cozy Crochet Hat", price: "₹650", imgSrc: "/assets/flowers/3.png" },
  { id: 4, name: "Handmade Crochet Basket", price: "₹1500", imgSrc: "/assets/flowers/4.png" },
  { id: 5, name: "Crochet Scarf", price: "₹900", imgSrc: "/assets/flowers/5.png" },
];

// Positions for semicircular layout for each visible product card
const positions = [
  { x: -500, y: 180, rotate: -25, scale: 0.7, blur: 3, opacity: 0.4 }, // far left
  { x: -330, y: 90, rotate: -15, scale: 0.85, blur: 2, opacity: 0.6 },  // left
  { x: 0, y: 0, rotate: 0, scale: 1.1, blur: 0, opacity: 1 },           // center
  { x: 330, y: 90, rotate: 15, scale: 0.85, blur: 2, opacity: 0.6 },    // right
  { x: 500, y: 180, rotate: 30, scale: 0.7, blur: 3, opacity: 0.4 },    // far right
];

export default function Products() {
  const [centerIndex, setCenterIndex] = useState(0);

  // Calculate which 5 products to show based on centerIndex
  const visibleIndexes = Array(5)
    .fill(0)
    .map((_, i) => (centerIndex + i - 2 + products.length) % products.length);

  // Handlers to cycle through products left and right
  const prev = () => {
    setCenterIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };
  const next = () => {
    setCenterIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section className="min-h-[100vh] bg-[#fffaf0] flex flex-col items-center justify-center px-6 py-16 relative overflow-visible">
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-[#5c4931] z-30 relative">
        🌻 Our Products
      </h2>


      {/* Product cards container */}
      <div className="relative w-full max-w-6xl h-[300px] flex justify-center items-center select-none z-10 mt-10">
        {visibleIndexes.map((idx, i) => {
          const product = products[idx];
          const pos = positions[i];

          return (
            <div
              key={product.id}
              className="absolute top-1/2 left-1/2 rounded-xl shadow-lg overflow-hidden bg-white cursor-pointer transition-all duration-500"
              style={{
                width: pos.scale * 250,
                height: pos.scale * 320,
                filter: `blur(${pos.blur}px)`,
                opacity: pos.opacity,
                transform: `translate(calc(${pos.x}px - 50%), calc(${pos.y}px - 50%)) rotate(${pos.rotate}deg) scale(${pos.scale})`,
                zIndex: pos.opacity === 1 ? 20 : 10,
                cursor: i === 2 ? "default" : "pointer",
              }}
              onClick={() => {
                if (i !== 2) setCenterIndex(idx); // clickable only if not center card
              }}
              aria-label={`View ${product.name}`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" && i !== 2) setCenterIndex(idx);
              }}
            >
              <img
                src={product.imgSrc}
                alt={product.name}
                className="w-full h-64 object-cover rounded-t-xl"
                loading="lazy"
              />
              <div className="p-4 text-center">
                <h3 className="text-xl font-semibold text-[#5c4931]">{product.name}</h3>
                <p className="text-pink-700 font-bold mt-2">{product.price}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prev}
        aria-label="Previous product"
        title="Previous product"
        className="absolute bottom-44 left-[calc(50%-280px)] w-10 h-10 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-lg hover:bg-pink-700 transition z-20"
        style={{ transform: "rotate(-15deg)" }}
      >
        ←
      </button>
      <button
        onClick={next}
        aria-label="Next product"
        title="Next product"
        className="absolute bottom-44 right-[calc(50%-280px)] w-10 h-10 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-lg hover:bg-pink-700 transition z-20"
        style={{ transform: "rotate(15deg)" }}
      >
        →
      </button>
    </section>
  );
}
