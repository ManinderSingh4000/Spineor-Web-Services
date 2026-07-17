import { useMemo, useState } from "react";
import jobs from "../data/jobs";
import JobCard from "../components/JobCard";
import Filters from "../components/Filters";
import JobSearchFilter from "../components/JobSearchFilter";
import { DEFAULT_SEARCH_VALUES, filterJobsBySearch } from "../utils/filterJobs";

const Jobs = () => {
  const [filters, setFilters] = useState({
    ...DEFAULT_SEARCH_VALUES,
  });

  const filteredJobs = useMemo(
    () => filterJobsBySearch(jobs, filters),
    [filters],
  );

  const handleSearch = (form) => {
    setFilters((prev) => ({
      ...prev,
      keyword: form?.keyword ?? "",
      location: form?.location ?? "",
      country: form?.country ?? prev.country,
      state: form?.state ?? "",
    }));
  };

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFiltersPatch = (patch) => {
    setFilters((prev) => ({
      ...prev,
      ...patch,
    }));
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <JobSearchFilter
        className="bg-[#184a88]"
        onSearch={handleSearch}
        onChange={handleSearch}
        autoSearch
        defaultValues={filters}
        jobCount={filteredJobs.length}
      />
      <div className=" py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1">
              <Filters
                filters={filters}
                onChange={handleFilterChange}
                onPatch={handleFiltersPatch}
                jobs={filteredJobs.length}
              />
            </div>
            <div className="md:col-span-3">
              {filteredJobs.length === 0 ? (
                <p className="text-gray-600 text-lg">
                  No jobs match your search. Try different keywords or location.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
