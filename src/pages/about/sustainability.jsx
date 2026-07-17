import React from "react";
import { Link } from "react-router-dom";

const Sustainability = () => {
  return (
    <div className="w-full font-sans">

      {/* ── HERO ── */}
      <section className="bg-[#0f2147] pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs text-gray-400 mb-8 tracking-wide">
            home &nbsp;/&nbsp; about us &nbsp;/&nbsp; sustainability
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight max-w-lg">
            simultaneous promotion{" "}
            <span className="text-blue-400">of all interests.</span>
          </h1>
        </div>
      </section>


      {/* ── VOLUNTEER WITH SPINEOR ── */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-16 grid md:grid-cols-2 gap-12 items-start">

          <div className="pt-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f2147] leading-tight mb-6">
              volunteer with<br />spineor overseas.
            </h2>
            <p className="text-gray-500 text-sm leading-7 mb-4">
              Spineor has a far-reaching partnership with Voluntary Service Overseas
              (VSO). This public – private partnership is fully in line with Spineor's
              long-standing commitment to Corporate Social Responsibility.
            </p>
            <p className="text-gray-500 text-sm leading-7">
              Spineor offer employees the opportunity to volunteer their services and
              skills for extended assignments in developing countries.
            </p>
          </div>

          {/* Photo with decorative circles */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=80"
              alt="volunteer with spineor overseas"
              className="w-full h-72 object-cover object-top rounded-sm"
            />
            {/* decorative blobs */}
            <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-blue-400 opacity-80 z-10" />
            <div className="absolute bottom-8 -left-8 w-10 h-10 rounded-full bg-yellow-300 opacity-90 z-10" />
            <div className="absolute top-6 -right-4 w-8 h-8 rounded-full bg-blue-200 opacity-70" />
          </div>

        </div>
      </section>


      {/* ── BUILDING A SUSTAINABLE FUTURE ── */}
      <section className="bg-[#f0ede8]">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-16 grid md:grid-cols-[280px_1fr] gap-16">

          <div>
            <h3 className="text-xl font-bold text-[#0f2147] leading-snug">
              building a sustainable<br />future.
            </h3>
          </div>

          <div className="space-y-10 text-gray-600 text-sm leading-7">

            <p>
              It's everyone's job to give back to the society and we take pride in our
              ability to find suitable jobs for workers, and ideal candidates for our
              clients; but our commitment to society does not stop there.
            </p>

            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
                simultaneous promotion of all interests
              </p>
              <p>
                This is one of our core business values and highlights the responsibility
                we feel towards the people and communities we serve, worldwide.
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
                voluntary service overseas (VSO)
              </p>
              <p>
                Spineor has a far-reaching partnership with VSO. This public – private
                partnership started in 2004 and is fully in line with Spineor's
                long-standing commitment to sustainability. Together, we have achieved a
                lot and we will continue to work towards building a more inclusive and
                sustainable society.
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
                towards a better future
              </p>
              <p>
                Our desire to apply our knowledge and skills to help alleviate poverty in
                communities outside our regular remit have pushed many of our operating
                companies to take up activities that help raise awareness of VSO, increase
                volunteer numbers, and offer the possibility to volunteer to their staff.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ── FOOTER ── */}
      <footer className="bg-[#0f2147] text-gray-400 pt-16 pb-10">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 pb-12 border-b border-white/10 text-xs leading-7">

            <div>
              <p className="text-white font-semibold mb-3">find a job</p>
              <ul className="space-y-1">
                <li>
                  <Link to="/find_a_job" className="hover:text-white transition-colors">
                    explore all jobs
                  </Link>
                </li>
                <li>
                  <Link to="/find_a_job" className="hover:text-white transition-colors">
                    submit your cv
                  </Link>
                </li>
                <li><a href="#" className="hover:text-white transition-colors">join our team</a></li>
                <li><a href="#" className="hover:text-white transition-colors">refer a friend</a></li>
              </ul>
              <p className="text-white font-semibold mt-6 mb-3">for talents</p>
              <ul className="space-y-1">
                <li><a href="#" className="hover:text-white transition-colors">aptaresume</a></li>
                <li>
                  <Link to="/resources/testimonial#talent" className="hover:text-white transition-colors">
                    testimonials
                  </Link>
                </li>
                <li>
                  <Link to="/career_advice" className="hover:text-white transition-colors">
                    career advice
                  </Link>
                </li>
                <li>
                  <Link to="/career_advice/scams" className="hover:text-white transition-colors">
                    beware of job scams
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-white font-semibold mb-3">for employers</p>
              <ul className="space-y-1">
                <li>
                  <Link to="/for_employer/submit_vacancy" className="hover:text-white transition-colors">
                    submit a vacancy
                  </Link>
                </li>
                <li>
                  <Link to="/for_employer/callback" className="hover:text-white transition-colors">
                    request a callback
                  </Link>
                </li>
                <li>
                  <Link to="/for_employer/our-solutions" className="hover:text-white transition-colors">
                    our services
                  </Link>
                </li>
                <li><a href="#" className="hover:text-white transition-colors">specialisms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">case studies</a></li>
                <li>
                  <Link to="/resources/testimonial#employer" className="hover:text-white transition-colors">
                    testimonials
                  </Link>
                </li>
              </ul>
              <p className="text-white font-semibold mt-6 mb-3">resources</p>
              <ul className="space-y-1">
                <li><a href="#" className="hover:text-white transition-colors">case studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">press room</a></li>
                <li><a href="#" className="hover:text-white transition-colors">blogs</a></li>
              </ul>
            </div>

            <div>
              <p className="text-white font-semibold mb-3">workforce insights</p>
              <ul className="space-y-1">
                <li>
                  <Link to="/resources/talent-insights" className="hover:text-white transition-colors">
                    talent insights reports
                  </Link>
                </li>
                <li>
                  <Link to="/resources/employer-brand-research" className="hover:text-white transition-colors">
                    employer brand research reports
                  </Link>
                </li>
                <li>
                  <Link to="/resources/salary-trends" className="hover:text-white transition-colors">
                    salary trends reports
                  </Link>
                </li>
                <li>
                  <Link to="/resources/edi-reports" className="hover:text-white transition-colors">
                    edib reports
                  </Link>
                </li>
                <li>
                  <Link to="/resources/workforce_insights" className="hover:text-white transition-colors">
                    workforce reports
                  </Link>
                </li>
                <li>
                  <Link to="/resources/startup-hiring" className="hover:text-white transition-colors">
                    startup, hiring trends
                  </Link>
                </li>
                <li>
                  <Link to="/resources/talent-pulse" className="hover:text-white transition-colors">
                    talent pulse surveys
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 md:col-span-2">
              <p className="text-white font-semibold mb-3">jobs</p>
              <div className="grid grid-cols-2 gap-x-6">
                <ul className="space-y-1">
                  <li><Link to="/jobs/operational/engineering" className="hover:text-white transition-colors">engineering jobs</Link></li>
                  <li><Link to="/jobs/cxo" className="hover:text-white transition-colors">cao jobs</Link></li>
                  <li><Link to="/jobs/operational/manufacturing" className="hover:text-white transition-colors">manufacturing jobs</Link></li>
                  <li><Link to="/jobs/operational/supply_chain" className="hover:text-white transition-colors">supply chain & logistics jobs</Link></li>
                  <li><Link to="/jobs/operational/education" className="hover:text-white transition-colors">education jobs</Link></li>
                </ul>
                <ul className="space-y-1">
                  <li><Link to="/jobs/operational/finance_accounting" className="hover:text-white transition-colors">finance & accounting jobs</Link></li>
                  <li><Link to="/jobs/operational/healthcare" className="hover:text-white transition-colors">healthcare jobs</Link></li>
                  <li><Link to="/jobs/operational/hr_admin_support" className="hover:text-white transition-colors">hr & admin support jobs</Link></li>
                  <li><a href="#" className="hover:text-white transition-colors">freshers jobs</a></li>
                  <li><Link to="/jobs/operational/legal_and_compliance" className="hover:text-white transition-colors">legal & compliance jobs</Link></li>
                  <li><Link to="/jobs/operational/sales-marketing" className="hover:text-white transition-colors">sales & marketing jobs</Link></li>
                </ul>
              </div>
            </div>

          </div>

          {/* Bottom bar */}
          <div className="pt-8 flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex items-center gap-4">
              {/* Social icons */}
              {["linkedin", "facebook", "twitter", "youtube", "instagram"].map((name) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center hover:border-white/60 transition-colors"
                >
                  <span className="text-[9px] uppercase text-gray-400">{name[0]}</span>
                </a>
              ))}
            </div>
            <p className="text-[11px] text-gray-500 md:ml-4 leading-5">
              © 2024 Spineor India Private Limited. CIN U74899DL1992PTC048672. Registered address: 7th & 8th Floor, No.78/9,
              Residency Road, Bangalore-560025. TN: 080-678.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-gray-500 mb-6">
              <a href="#" className="hover:text-white transition-colors">terms & conditions</a>
              <a href="#" className="hover:text-white transition-colors">cookies</a>
              <a href="#" className="hover:text-white transition-colors">misconduct reporting procedures</a>
              <a href="#" className="hover:text-white transition-colors">accessibility</a>
              <a href="#" className="hover:text-white transition-colors">be aware</a>
              <a href="#" className="hover:text-white transition-colors">sitemap</a>
              <a href="#" className="hover:text-white transition-colors">privacy statement</a>
            </div>
            <p className="text-[11px] text-gray-500 leading-6">
              <span className="text-blue-400 font-medium">Security Advice:</span> Spineor India does not charge any fee at any stage of its
              recruitment process from the candidate nor allows their employees to collect any fees from any candidates.{" "}
              <a href="#" className="underline hover:text-white transition-colors">Click here to know more</a>
            </p>
            <p className="text-[11px] text-gray-500 leading-6 mt-3">
              EEO Statement: Spineor India is an Equal Employment Opportunity Employer. All qualified applicants receive consideration for
              employment without regard to race, color, religion, sex, sexual orientation, gender identity or expression, appearance, national
              origin, age, marital status, veteran status, or disability status, or any other characteristics. Our global mission is to become
              the world's most equitable and specialised talent company, and we actively embrace diversity and inclusion as the cornerstone of
              our success.{" "}
              <a href="#" className="underline hover:text-white transition-colors">To read more of Spineor India's work in the space of equity, diversity and inclusion please click here</a>.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default Sustainability;
