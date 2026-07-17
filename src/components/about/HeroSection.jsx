import { Link } from "react-router-dom";
import bannerimg from "../../assets/banner.webp";
import aboutbannerimg from "../../assets/aboutherobanner.png";

const HeroSection = () => {
  return (
    <>
      <section
        className="relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${bannerimg})` }}
      >
        <div className="absolute inset-0 bg-[#0f1941]/55" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 lg:px-5 pt-14 md:pt-20 pb-16 md:pb-24">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#87BBE5]">
              About Spineor Technology
            </p>
            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-white">
              Connecting{" "}
              <span className="text-[#87BBE5]">Talent</span> With Opportunity
            </h1>
            <p className="mt-6 text-base md:text-lg text-white/90 leading-relaxed max-w-2xl">
              Building high-performing teams through strategic recruitment,
              innovative talent solutions, and deep industry expertise.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/for_employer/callback"
                className="inline-flex items-center justify-center rounded-lg bg-[#2175d9] px-8 py-3 text-base font-semibold text-white shadow-md shadow-[#0f1941]/25 transition-colors hover:bg-[#194a89] active:bg-[#153d73]"
              >
                Hire Talent
              </Link>
              <Link
                to="/jobs"
                className="inline-flex items-center justify-center rounded-lg border border-white/80 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-white hover:text-[#0f1941]"
              >
                Explore Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-white">
        <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#2175d9]/40 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 lg:px-5 py-12 md:py-20 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <p className="text-[#5c6b80] leading-relaxed">
              At <strong className="text-[#0f1941]">Spineor Technology</strong>,
              we believe great businesses are built by great people. Our mission is
              to connect ambitious organizations with exceptional talent, enabling
              companies to grow faster and professionals to achieve meaningful
              careers.
            </p>
            <p className="mt-4 text-[#5c6b80] leading-relaxed">
              With a deep understanding of industry demands and evolving workforce
              trends, we provide intelligent recruitment solutions that help
              businesses find the right talent at the right time. From startups
              to global enterprises, we partner with organizations to build
              stronger, smarter, and more agile teams.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-[#2175d9]/20 to-[#184a88]/10" />
              <img
                src={aboutbannerimg}
                alt="Spineor Technology team collaboration"
                className="relative w-full rounded-xl object-cover shadow-lg shadow-[#0f1941]/10"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
