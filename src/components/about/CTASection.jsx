import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="bg-[#184a88] py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10">
        <div className="w-full md:max-w-3xl text-center md:text-left">
          <h2 className="text-white text-3xl md:text-5xl font-light leading-tight">
            Ready to transform your talent strategy?
          </h2>
          <p className="text-[#87BBE5] text-xl md:text-2xl font-light leading-relaxed mt-3 md:mt-4">
            Partner with Spineor Technology and unlock precision hiring.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center md:justify-end shrink-0">
          <Link
            to="/for_employer/callback"
            className="inline-flex items-center justify-center rounded-md border border-white px-8 py-3 md:py-4 text-lg text-white transition hover:bg-white hover:text-[#0f1941]"
          >
            Hire Talent
          </Link>
          <Link
            to="/jobs"
            className="inline-flex items-center justify-center rounded-md bg-[#2175d9] px-8 py-3 md:py-4 text-lg font-semibold text-white transition hover:bg-[#194a89]"
          >
            Find Jobs
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
