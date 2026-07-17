import React from "react";

const SectionHeader = ({ heading, className = "" }) => {
  return (
    <div className={`${className}`}>
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">
        {heading}
      </h2>
    </div>
  );
};

export default SectionHeader;