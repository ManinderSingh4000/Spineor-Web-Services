import React from "react";

const SectionSubtitle = ({ Subtitle, className = "" }) => {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="text-xl font-semibold mb-8">
        {Subtitle}
      </h2>
    </div>
  );
};

export default SectionSubtitle;