import React from "react";
function Service({ title, description, icon }) {
  return (
    <>
      <div className="w-[90%] mb-5 p-4">
  {/* Flex container for icon and title */}
  <div className="flex items-center gap-3 mb-2">
    <div className="text-4xl text-red-700">{icon}</div>
    <h1 className="text-lg font-bold ml-5">{title}</h1>
  </div>

  {/* Description below */}
  <p className="text-start text-gray-700 ml-17">{description}</p>
</div>


    </>
  );
}
export default Service;
