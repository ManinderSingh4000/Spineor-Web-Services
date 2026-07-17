import React from 'react';

const Overview = ({ title, description, icon }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 hover:border-[#c10007] flex flex-col">
      {icon && (
        <div className="mb-4 text-gray-700">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-bold text-gray-900 mb-3">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default Overview;