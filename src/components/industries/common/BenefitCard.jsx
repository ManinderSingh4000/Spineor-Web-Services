import React from 'react';

const BenefitCard = ({ title, description, icon }) => {
  return (
    <div className="bg-white group rounded-lg shadow-sm p-4 border border-gray-200 hover:border-[#184a88] flex flex-col">
      {icon && (
        <div className="mb-4 text-gray-700">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#184a88] mb-3">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default BenefitCard;