import { useState } from "react";
import Job_Search_Bar from "../Job_search_bar";
import Job_Filter_With_Location from "../Job_Filter_With_Location";
import Similar_Jobs from "../../../components/SavedSearchBanner.jsx"
import NoResults from "../../../components/NoResults";
import Engineering_Jobs_Section from "../operational_jobs/Engineering_Jobs_Section.jsx";

const Ites_gcc = () => {
  const [search, setSearch] = useState("");

  return (
    <div className=" min-h-screen">
      <Job_Search_Bar/>
      <Job_Filter_With_Location/>
      <NoResults/>
      <section className="bg-[#ffb511]">
        <Similar_Jobs/>
      </section>
      <Engineering_Jobs_Section />
    </div>
  );
};

export default Ites_gcc;
