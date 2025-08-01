import React, { useEffect, useState } from "react";
import Navbar from "./Component/Navbar";
import HeroCarousel from "./Carousel/HeroCarousel";
import { HiOutlineLifebuoy } from "react-icons/hi2";
import { FiLayers } from "react-icons/fi";
import { AiOutlineMenu } from "react-icons/ai";
import { GoFile } from "react-icons/go";
import { RiContactsLine } from "react-icons/ri";
import { MdOutlineTv } from "react-icons/md";
import Service from "./Component/Service";
import Counter from "./Component/Counter";
import Portfolio from "./Component/Portfolio";



function App() {
  // const [postData, setPostData] = useState(null);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch(
  //         "https://jsonplaceholder.typicode.com/posts"
  //       );
  //       const data = await response.json();
  //       setPostData(data); // ✅ Correctly set the fetched array
  //       console.log("postData", data);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     }
  //   };

  //   fetchData();
  // }, []);

  return (
    <>
      <Navbar />
      <HeroCarousel />
      
      <div className="py-[50px] bg-gray-200 relative text-center">
        <div className="w-[75%] mx-auto">
          <h2 className="text-3xl py-8">
            Our<span className="font-bold text-3xl"> Services</span>
          </h2>
          <div className="flex items-center justify-between">
            <Service
              title={"Customer Support"}
              description={
                "Lorem ipsum dolor sit amet, consectetur adipiscing metus. elit. Quisque rutrum pellentesque imperdiet."
              }
              icon={<HiOutlineLifebuoy className="text-4xl text-blue-500" />}
            />
            <Service
              title={"Sliders"}
              description={
                "Lorem ipsum dolor sit amet, consedsafsdfasfasdfctetur adipiscing elit. Quisque rutrum pellentesque imperdiet. Nulla lacinia iaculis nulla"
              }
              icon={<FiLayers className="text-4xl text-blue-500" />}
            />
            <Service
              title={"Buttons"}
              description={
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque rutrum pellentesque imperdiet. Nulla lacinia iaculis nulla."
              }
              icon={<AiOutlineMenu className="text-4xl text-blue-500" />}
            />
          </div>
          <div className="flex items-center justify-between">
            <Service
              title={"HTML5 / CSS3 / JS"}
              description={
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque rutrum pellentesque imperdiet. Nulla lacinia iaculis nulla"
              }
              icon={<GoFile className="text-4xl text-blue-500" />}
            />
            <Service
              title={"Icons"}
              description={
                "Lorem ipsum dolor sit amet, consectetur adipiscing metus. elit. Quisque rutrum pellentesque imperdiet."
              }
              icon={<RiContactsLine className="text-4xl text-blue-500" />}
            />
            <Service
              title={"Lightbox"}
              description={
                "Lorem ipsum dolor sit amet, consedsafsdfasfasdfctetur adipiscing elit. Quisque rutrum pellentesque imperdiet. Nulla lacinia iaculis nulla"
              }
              icon={<MdOutlineTv className="text-4xl text-blue-500" />}
            />
          </div>
        </div>
      </div>
      <Counter />
      <Portfolio />
    
      <div>
        {/* <h2 className="text-center py-5 font-bold text-3xl">Posts</h2> */}
        {/* <div className="font-bold text-2xl text-center py-5"> */}
        {/* {postData?.map((post, index) => (
            <div key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          ))} */}
      </div>
      {/* </div> */}
    </>
  );
}

export default App;
