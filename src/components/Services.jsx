import React from "react";
import aboutbannerimg from "../assets/talent_shortage_bg.png"
import ServiceCard from "./ServiceCard";





const Services = ({data,heading,className}) => {

 
  return (
    <section className="py-10 md:py-16" >
      <div className="max-w-7xl mx-auto px-4 lg:px-5">
        <div className="text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-center mb-5 md:mb-8">
            {heading}
          </h2>
        </div>
        
          <div className={`grid grid-cols-1 sm:grid-cols-2  gap-5 ${className?className: `lg:grid-cols-${data?.length}`}`}>
            {data?.map((service, index) => (
              <ServiceCard
                image={service?.imgSrc}
                title={service?.title}
                description={ service?.hoverDescription}
                buttonText="Learn More"
                path={service?.path}
                id={service?.id}
                key={index}
              />
            ))}
          </div>
        </div>
    </section>
  );
};

export default Services;
