import React from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  { id: 1, name: "Bouquets", imgSrc: "/assets/flowers/1.png", link: "/category/cocktails" },
  { id: 2, name: "Gift Sets", imgSrc: "/assets/flowers/2.png", link: "/category/menu" },
  { id: 3, name: "Home Decor", imgSrc: "/assets/flowers/3.png", link: "/category/spaces" },
  { id: 4, name: "Special Orders", imgSrc: "/assets/flowers/4.png", link: "/category/doubletree" },
  { id: 5, name: "Events & Parties", imgSrc: "/assets/flowers/5.png", link: "/category/events" },
];

export default function CategoryMenu() {
  const navigate = useNavigate();

  return (
    <section className="w-full h-screen flex flex-col justify-center  bg-[#fffdf6]">
      {categories.map((cat) => (
        <div
          key={cat.id}
          className="group flex items-center justify-between w-full h-24 px-8 border-b border-[#8B4513] cursor-pointer relative"
          onClick={() => navigate(cat.link)}
        >
          {/* Category Text */}
          <div className="text-[#8B4513] z-10">
            <h2 className="text-4xl md:text-5xl font-bold">{cat.name}</h2>
            <span className="text-sm mt-1 block opacity-70">Explore Our Handmade Creations</span>
          </div>

          {/* Image on hover */}
          <div className="w-60 h-60 overflow-hidden rounded-lg opacity-0 translate-x-10 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out">
            <img
              src={cat.imgSrc}
              alt={cat.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      ))}
    </section>
  );
}
