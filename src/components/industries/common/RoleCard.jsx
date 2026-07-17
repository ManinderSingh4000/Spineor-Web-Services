import React from 'react';

const RoleCard = ({ title, icon }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-gray-200 hover:-translate-y-1">
      {icon && (
        <div className="mb-3 text-gray-700">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-900 leading-tight">
        {title}
      </h3>
    </div>
  );
};

export default RoleCard;