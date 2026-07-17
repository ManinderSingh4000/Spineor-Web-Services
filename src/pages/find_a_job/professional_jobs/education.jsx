// Education.jsx
import React, { useState } from "react";
import Job_Filter_With_Location from "../Job_Filter_With_Location";
import Job_Search_Bar from "../Job_search_bar";
import NoResults from "../../../components/NoResults";
import Similar_Jobs from "../../../components/SavedSearchBanner.jsx";

const Education = () => {
  const [selectedRange, setSelectedRange] = useState("10 km");
  
  return (
    <div className="min-h-screen bg-white font-sans">
      

      <Job_Search_Bar/>
      <Job_Filter_With_Location/>
      <NoResults/>
      <section className="bg-[#ffb511]">
        <Similar_Jobs/>
      </section>
     
    </div>
  );
};

export default Education;
