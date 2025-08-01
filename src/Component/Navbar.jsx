import React from "react";
import logo from "../assets/logo.svg";
import logo2 from "../assets/logo2.png";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";

function Navbar() {
  return (
    <>
      <div className="relative w-full">
        {/* Top bar with Buy Now button */}
        <div className="h-14 bg-gray-900 flex items-center justify-between px-7 ">
          <img className="h-5" src={logo} alt="Logo" />
          <button className="bg-green-600 px-4 py-[5px] text-white rounded cursor-pointer hover:bg-green-700">
            Buy now
          </button>
        </div>

        {/* "Remove Frame" Button at top-right corner */}
        <button className="absolute top-14 right-6 rounded-b-md text-[12px] px-6 py-3 hover:underline bg-gray-500 text-gray-300 z-10 cursor-pointer">
          Remove Frame
        </button>

        {/* Navigation Bar */}
        <div className="bg-gray-200 h-24 flex items-center">
          <img className="h-16 px-[13%]" src={logo2} alt="Logo2" />
          <nav className="flex items-center gap-x-7 text-sm px-10 uppercase font-semibold text-gray-700">
            <h4>Home</h4>
            <h4>Elements</h4>
            <h4>Features</h4>
            <h4>Pages</h4>
            <h4>Portfolio</h4>
            <h4>Blog</h4>
            <h4>Shop</h4>
            <span className="flex items-center gap-x-3 text-gray-800 ml-10">
              <FaFacebookF
                size={"2vw"}
                className="text-2xl p-2 text-gray-800 rounded-full transition duration-300 hover:text-white hover:bg-blue-500"
              />
              <FaXTwitter
                size={"2vw"}
                className="text-2xl p-2 text-gray-800 rounded-full transition duration-300 hover:text-white hover:bg-blue-500"
              />
              <div className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blue-500 transition duration-300">
                <FaLinkedinIn className="text-1xl text-gray-800 hover:text-white" />
              </div>
            </span>
          </nav>
        </div>
      </div>
    </>
  );
}

export default Navbar;
