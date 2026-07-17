import React from 'react';
import BenefitCard from './BenefitCard';

const StaffingBenefits = ({benefits,stafingheading,stafingsubheading}) => {
 

  return (
    <section className="sm:px-6 lg:px-8 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto py-10 md:py-16 px-6">
        <h2 className="text-2xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          {stafingheading}
        </h2>
        <h5 className="text-xl font-semibold mb-8 text-center">
          {stafingsubheading}
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StaffingBenefits;