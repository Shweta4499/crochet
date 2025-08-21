import React from "react";
import { useParams } from "react-router-dom";

export default function CategoryPage() {
  const { categoryName } = useParams();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fffaf0] py-16 px-6">
      <h1 className="text-5xl font-bold text-[#5c4931] mb-6">
        {categoryName.charAt(0).toUpperCase() + categoryName.slice(1)}
      </h1>
      <p className="text-gray-600 text-center max-w-xl">
        Here will be all products for the <strong>{categoryName}</strong> category.
        You can render a product gallery here similar to SemiCircularProducts or Menu.
      </p>
    </div>
  );
}
