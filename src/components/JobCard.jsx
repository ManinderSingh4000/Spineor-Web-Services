import { Link } from "react-router-dom";

const JobCard = ({ job }) => { 
  return (
    <Link to={`/job-details/${job.id}`} className="h-full">
      <div className="bg-white rounded-lg shadow-sm p-3 border border-gray-200 hover:border-[#c10007] h-full flex flex-col transition-colors duration-200">
        <div className="flex justify-between items-start gap-4 mb-2">
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-[#000] line-clamp-2">
              {job.title}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Published: {job.date} – {job.location}
            </p>
          </div>

          <span className="bg-teal-500 text-white text-sm px-3 py-1 rounded-md whitespace-nowrap flex-shrink-0">
            {job.salary}
          </span>
        </div>

        <p className="text-gray-600 text-sm mt-2 leading-relaxed flex-grow line-clamp-4">
          {job.description}
        </p>
      </div>
    </Link>
  );
};

export default JobCard;