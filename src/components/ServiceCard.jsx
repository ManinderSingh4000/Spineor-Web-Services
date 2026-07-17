import React from "react";
import {Link} from "react-router-dom";

const ServiceCard = ({ image, title, description, buttonText,path,id }) => {
  console.log("id",id);
   const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section.scrollIntoView({ behavior: "smooth" });
  };
  console.log("path",path);
  return (
    <div className="relative group h-[420px] rounded-xl overflow-hidden cursor-pointer" onClick={()=>scrollToSection(id)}>
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />
      <div className="absolute bg-[#184a88] top-0 left-0 w-full h-full opacity-0 group-hover:opacity-60 transition-opacity duration-300 ease-in-out"></div>
      <div className="absolute left-0 bottom-0 w-full h-full flex flex-col justify-end p-6 text-white bg-[linear-gradient(-180deg,rgba(15,25,65,0)_50%,rgb(15,25,65)_100%)]">
        <h3 className="text-xl md:text-2xl font-medium leading-snug">{title}</h3>
        <Link to={path}>
          <div className="opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-80 transition-all duration-500 overflow-hidden">
            
            <p className="mt-4 text-sm text-gray-200 leading-relaxed">
              {description}
            </p>

            {buttonText && (
          
              <button className="mt-6 border border-white px-5 py-2 rounded-md hover:bg-white hover:text-black transition">
                {buttonText}
              </button>
            
              )}
              
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;