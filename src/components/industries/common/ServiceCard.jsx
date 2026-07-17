import React from "react";

const ServiceCard = ({
  image,
  title,
  description,
 
}) => {
  return (
    <div className="group bg-white rounded-xl shadow-[0_2px_12px_#00000014]  hover:shadow-[0_4px_20px_#0000001f] overflow-hidden ">
      {/* Image */}
      <div className="">
        <img
          src={image}
          alt={title}
          className="w-full"
        />
      </div>
      <div className="p-5 flex flex-col gap-3">
        <h3 className="font-bold text-2xl">
          {title}
        </h3>
        <p className="text-gray-600 ">
          {description}
        </p>
      </div>
        
    </div>
  );
};

export default ServiceCard;