import React from "react";
import SectionHeader from "./SectionHeader";
import SectionSubtitle from "./SectionSubtitle";
import ServiceCard from "./ServiceCard";


const ServicesGrid = ({services,heading, Subtitle, servicesdescription1, servicesdescription2}) => {


  return (
    <section className=" ">
      <div className="max-w-7xl mx-auto py-10 md:py-16 px-6">
        <SectionHeader heading={heading} />
        <SectionSubtitle Subtitle={Subtitle} />
        <p className="text-gray-600 leading-relaxed mb-3 text-center  md:text-lg">{servicesdescription1}</p>
        <p className="text-gray-600 leading-relaxed text-center md:text-lg">{servicesdescription2}</p>
        {/* <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              image={service.image}
              title={service.title}
              description={service.description}
              
            />
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default ServicesGrid;