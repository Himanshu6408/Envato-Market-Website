import React from "react";
import pic1 from "../assets/pic1.jpg";
import pic2 from "../assets/pic2.jpg";
import pic3 from "../assets/pic3.jpg";
import pic4 from "../assets/pic4.jpg";
import { GoPlus } from "react-icons/go";

function Portfolio() {
  const images = [pic1, pic2, pic3, pic4];

  return (
    <div className="w-full mx-auto py-10">
      <h1 className="text-3xl text-center py-20 border-t border-gray-300">
        Our <span className="font-bold">Portfolio</span>
      </h1>

      <div className="w-full h-72 flex">
        {images.map((item, index) => (
          <div
            key={index}
            className="w-full h-72 overflow-hidden relative group cursor-pointer"
          >
            <img
              className="h-72 w-full object-cover duration-300 ease-in-out"
              src={item}
              alt={`portfolio-${index}`}
            />

            {/* Hover Overlay Background */}
            <div className="absolute inset-0 bg-gray-800 opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>

            {/* Top-right Plus Icon */}
            <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="h-10 w-10 bg-blue-500 flex items-center justify-center">
                <GoPlus className="text-white" size={"1.5rem"} />
              </div>
            </div>

            {/* Centered Content on Hover */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center opacity-0 group-hover:opacity-100 transition duration-300 space-y-2">
              <h1 className="text-white text-xl font-semibold">
                Project Title
              </h1>
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                Project Type
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;
