import EnvelopeComponent from "../pages/find_a_job/envelope.jsx";

const Similar_Jobs = () => {
  return (
    <div className="w-full py-10 md:py-0">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
        <div className="flex gap-6 md:gap-10 flex-col md:flex-row w-full items-center">
          {/* Icon Placeholder */}
            <div className="md:ml-auto md:order-[2]">
              <EnvelopeComponent className="max-h-60 md:max-h-none" />
            </div>
            <div className="flex-1">

              <h2 className="text-[40px] lg:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
                let similar jobs come to you
              </h2>

              <p className="text-lg tracking-normal leading-[30px] mt-3 md:mt-5">
                we will keep you updated when we have similar job postings.
              </p>

              <button className="text-lg leading-[30px] w-full md:w-auto inline-block rounded-[4px] min-h-[50px] md:min-h-[60px] mt-[20px] md:mt-[30px] px-[30px] bg-[#0f1941] hover:bg-[#3c4464] text-white">
                set a saved search & alert
              </button>

            </div>

            
          </div>
        </div>
      
    </div>
  );
};

export default Similar_Jobs;
