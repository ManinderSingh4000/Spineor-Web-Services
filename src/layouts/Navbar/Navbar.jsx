import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../svg/logo";
import OurServiceIcon from "./OurServicesIcons";
import { ourServicesColumns } from "./ourServicesMenu";

const mainNavItems = [
  { key: "jobs", label: "Find a Job" },
  { key: "talent", label: "For Talent" },
  { key: "employer", label: "For Employer" },
  { key: "our_services", label: "Our Services" },
  { key: "about", label: "About us", path: "/about" },
];

const capitalizeLabel = (text = "") =>
  text
    .split(/\s+/)
    .map((word) => {
      if (!word) return word;
      if (word.includes("/")) {
        return word
          .split("/")
          .map((part) => {
            if (!part) return part;
            if (part === part.toUpperCase() && part.length > 1) return part;
            return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
          })
          .join("/");
      }
      if (word === word.toUpperCase() && word.length > 1) return word;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const megaMenus = {
    jobs: [
      {
        title: "job search",
        path : "/jobs",
        items: [
          { label: "Submit your CV", path: "/submit-a-resume" },
          { label: "Contract roles", path: "/jobs/contract" },
          { label: "Current job openings", path: "/jobs" },
          { label: "Cxo roles", path: "/jobs/cxo" },
          { label: "Job fairs", path: "/jobs/fairs" },
          { label: "Permanent roles", path: "/jobs/permanent" },
        ],
      },
      {
        title: "Operational jobs",
        path : "/jobs",
        items: [
          { label: "Engineering", path: "/jobs/operational/engineering" },
          { label: "Manufacturing", path: "/jobs/operational/manufacturing" },
          { label: "Supply chain & logistics", path: "/jobs/operational/supply_chain" }
        ],
      },
      {
        title: "professional jobs",
        path : "/jobs",
        items: [
          { label: "Banking sales", path: "/jobs/operational/banking-sales" },
          { label: "Education", path: "/jobs/operational/education" },
          { label: "Finance & accounting", path: "/jobs/operational/finance_accounting" },
          { label: "Healthcare", path: "/jobs/operational/healthcare" },
          { label: "HR & admin support", path: "/jobs/operational/hr_admin_support" },
          { label: "ITES/GCC", path: "/jobs/operational/ites_gcc" },
          { label: "legal & compliance", path: "/jobs/operational/legal_and_compliance" },
          { label: "Sales & marketing", path: "/jobs/operational/sales-marketing" },
        ],
      },
     
      {
        title: "ongoing hiring drives",
        path : "/jobs",
        items: [
          {
            label: "Banking finance and sales jobs",
            path: "/jobs/ongoing_hiring_drive/banking_finance_sales_job",
          },
          {
            label: "Financial product sales jobs",
            path: "/jobs/ongoing_hiring_drive/financial_product_sales_job",
          },
        ],
      },
    ],
 
    talent: [
      {
        title: "operational",
        path : "/for_talent/operational" ,
        items: [
          { label: "engineering", path: "/for_talent/operational/engineering" },
          { label: "manufacturing", path: "/for_talent/operational/manufacturing" },
          { label: "supply chain & logistics", path: "/for_talent/operational/supply_chain" },
        ],
      },
      {
        title: "professional",
        path : "/for_talent/professional" ,
        items: [
          { label: "banking finance sales", path: "/for_talent/banking" },
          { label: "finance & accounting", path: "/for_talent/finance" },
          { label: "hr & support", path: "/for_talent/hr" },
          { label: "ites/gcc", path: "/for_talent/ites" },
          { label: "legal & compliance", path: "/for_talent/legal" },
          { label: "pharma healthcare & lifesciences", path: "/for_talent/pharma" },
          { label: "sales & trade marketing", path: "/for_talent/sales" },
          { label: "wholesale & retail", path: "/for_talent/retail" },
        ],
      },
      {
        title: "executive (cxo roles)",
        path : "/for_talent/executive" ,
        items: [
          { label: "faqs", path: "/for_talent/executive#faqs" },
          { label: "join talent pool", path: "/for_talent/executive#talent-pool" },
          { label: "latest jobs", path: "/for_talent/executive#jobs" },
        ],
      },
      {
        title: "career advice",
        path : "/career_advice" ,
        items: [
          { label: "beware of job scams", path: "/career_advice/scams" },
          { label: "career tests", path: "/career_advice/tests" },
          { label: "career tips", path: "/career_advice/career_tips" },
          { label: "interview tips", path: "/career_advice/interview" },
          { label: "job profiles", path: "/career_advice/profiles" },
          { label: "job search advice", path: "/career_advice/job-search" },
          { label: "job seeker toolkit", path: "/career_advice/toolkit" },
          { label: "resume tips", path: "/career_advice/resume" },
        ],
      },
     
    ],
 
    employer: [
      {
        title: "submit a vacancy",
        path : "/for_employer/submit_vacancy" ,
        items: [
          { label: "request a callback", path: "/for_employer/callback" },
        ],
      },
      {
        title: "operational",
        path : "/for_employer/operational" ,
        items: [
          { label: "engineering", path: "/for_employer/operational/engineering" },
          { label: "manufacturing", path: "for_employer/operational/manfacturing" },
          { label: "supply chain & logistics", path: "/for_employer/operational/supply_chain" },
        ],
      },
      {
        title: "professional",
        path : "/for_employer/professional" ,
        items: [
          { label: "banking finance sales", path: "/for_employer/banking" },
          { label: "finance & accounting", path: "/for_employer/finance" },
          { label: "hr & support", path: "/for_employer/hr" },
          { label: "ites/gcc", path: "/for_employer/ites" },
          { label: "legal & compliance", path: "/for_employer/legal" },
          {
            label: "pharma healthcare & lifesciences",
            path: "/for_employer/pharma",
          },
          { label: "sales & trade marketing", path: "/for_employer/sales" },
          { label: "wholesale & retail", path: "/for_employer/retail" },
        ],
      },
     
      {
        title: "enterprise",
        path: "/for_employer/enterprise",
        items: [
          { label: "advisory", path: "/for_employer/enterprise#advisory" },
          { label: "talent acquisition", path: "/for_employer/enterprise#acquisition" },
          { label: "talent development", path: "/for_employer/enterprise#talent-development" },
          { label: "talent transition", path: "/for_employer/enterprise#talent-transition" },
        ],
      },
      {
        title: "our services",
        path : "/for_employer/our_services" ,
        items: [
          { label: "executive search", path: "/services/executive-search" },
          { label: "hire-to-retire", path: "/services/hire-to-retire" },
          { label: "managed services", path: "/services/managed-services" },
          { label: "payroll", path: "/services/payroll" },
          { label: "perm recruitment", path: "/services/perm-recruitment" },
          { label: "talent export", path: "/services/talent_export" },
          { label: "temp recruitment", path: "/services/temp_recruit" },
          { label: "workforce advisory", path: "/services/workspace-advisory" },
        ],
      },
    ],
    about: [
      {
        title: "our history",
        path : "/about/our_history" ,
        // items: [
        //   { label: "ed&i", path: "/about/edi" },
        //   { label: "our sponsorships", path: "/about/our-sponsorships" },
        //   { label: "sustainability", path: "/about/sustainability" },
        // ],
      },
    //   {
    //     title: "offices",
    //     path : "/offices/our_offices" ,
    //     items: [
    //       { label: "Chennai", path: "/offices/india/chennai" },
    //       { label: "Mohali", path: "/offices/india/mohali" },
    //       { label: "Canada", path: "/offices/canada/mohali" },
    //       { label: "view all", path: "/offices" },
    //     ],
    //   },
    ],
    saved_jobs : [
      {
        title : "Saved_Jobs",
        path : "/saved_jobs"
      }
    ]
 
  };
 
  const pillLinkClass = (isActive) =>
    `whitespace-nowrap rounded-full px-2.5 xl:px-4 py-2 text-xs xl:text-sm font-medium transition-colors ${
      isActive
        ? "bg-[#f3f3f3] text-[#1a1a1a]"
        : "text-[#1a1a1a] hover:bg-[#f8f8f8] hover:text-[#184a88]"
    }`;

  const dropdownPanelClass =
    "absolute left-0 w-full z-40 rounded-b-2xl border-t border-[#e5e5e5]/70 bg-[#fafafa]/75 backdrop-blur-xl backdrop-saturate-150 shadow-[0_12px_40px_rgba(0,0,0,0.07)] ring-1 ring-white/40";

  return (
    <>
      <nav className="relative w-full bg-[#fafafa]">
        <div
          onMouseLeave={() => {
            if (!mobileMenuOpen) setActiveMenu(null);
          }}
        >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-[auto_1fr_auto] items-center h-16 lg:h-[72px] gap-3">
            <Link
              to="/"
              className="inline-flex shrink-0 items-center"
              aria-label="Spineor Technology home"
            >
              <Logo className="h-8 w-auto sm:h-9" />
            </Link>

            <div className="hidden lg:flex justify-center min-w-0">
              <div className="flex max-w-full items-center overflow-x-auto rounded-full border border-[#e5e5e5] bg-white px-1.5 py-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {mainNavItems.map((item) => (
                  <div
                    key={item.key}
                    className="shrink-0"
                    onMouseEnter={() =>
                      item.path ? setActiveMenu(null) : setActiveMenu(item.key)
                    }
                  >
                    {item.path ? (
                      <Link
                        to={item.path}
                        className={pillLinkClass(false)}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className={pillLinkClass(activeMenu === item.key)}
                      >
                        {item.label}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                aria-label="Toggle navigation menu"
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-[#1a1a1a] hover:bg-[#f3f3f3]"
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  setActiveMenu(null);
                }}
              >
                <svg
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {activeMenu === "our_services" && !mobileMenuOpen && (
          <div className={dropdownPanelClass}>
            <div className="max-w-7xl mx-auto px-6 py-6 flex justify-center gap-x-12 lg:gap-x-20">
              {ourServicesColumns.map((column, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-5 min-w-[14rem] max-w-xs">
                  {column.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setActiveMenu(null)}
                      className="flex items-center gap-4 text-gray-600 hover:text-[#184a88] transition group"
                    >
                      <span className="text-[#184a88] group-hover:scale-105 transition-transform">
                        <OurServiceIcon name={item.icon} />
                      </span>
                      <span className="text-sm leading-snug">{item.label}</span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeMenu && activeMenu !== "our_services" && !mobileMenuOpen && (
          <div className={dropdownPanelClass}>
            <div className="max-w-7xl mx-auto px-6 py-6 flex gap-x-10">
              {megaMenus[activeMenu]?.map((section, i) => (
                <div key={i} className="flex-1 min-w-0">
                  {section.path ? (
                    <Link
                      to={section.path}
                      onClick={() => setActiveMenu(null)}
                      className="text-[#184a88] block font-semibold hover:underline"
                    >
                      {capitalizeLabel(section.title)}
                    </Link>
                  ) : (
                    <h3 className="text-[#184a88] font-semibold">
                      {capitalizeLabel(section.title)}
                    </h3>
                  )}

                  <ul className="mt-3 text-gray-600 text-sm">
                    {section.items?.length > 0 ? (
                      section.items.map((item, idx) => (
                        <li key={idx} className="py-1.5">
                          <Link
                            to={item.path}
                            className="hover:text-[#184a88] transition"
                            onClick={() => setActiveMenu(null)}
                          >
                            {capitalizeLabel(item.label)}
                          </Link>
                        </li>
                      ))
                    ) : null}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
 
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#e5e5e5] bg-white">
            <div className="px-4 sm:px-6 py-4 space-y-3">
              {["jobs", "talent", "employer", "our_services", "about"].map((menuKey) => (
                <div key={menuKey} className="border-b pb-3">
                  <button
                    type="button"
                    className="w-full flex items-center justify-between text-left text-[#184a88] capitalize font-medium"
                    onClick={() =>
                      setActiveMenu(activeMenu === menuKey ? null : menuKey)
                    }
                  >
                    <span>
                      {menuKey === "jobs"
                        ? "Find a Job"
                        : menuKey === "talent"
                          ? "For Talent"
                          : menuKey === "employer"
                            ? "For Employer"
                            : menuKey === "our_services"
                              ? "Our Services"
                              : menuKey === "about"
                                ? "About us"
                                : capitalizeLabel(menuKey)}
                    </span>
                    <svg
                      className={`w-5 h-5 transition-transform ${
                        activeMenu === menuKey ? "rotate-180" : ""
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
 
                  {activeMenu === menuKey && menuKey === "our_services" && (
                    <div className="pt-3 space-y-3">
                      {ourServicesColumns.flat().map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#184a88]"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setActiveMenu(null);
                          }}
                        >
                          <span className="text-[#184a88]">
                            <OurServiceIcon name={item.icon} />
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {activeMenu === menuKey && menuKey !== "our_services" && (
                    <div className="pt-3 space-y-4">
                      {megaMenus[menuKey]?.map((section, i) => (
                        <div key={i}>
                          {section.path ? (
                            <Link
                              to={section.path}
                              className="text-[#184a88] font-medium"
                              onClick={() => {
                                setMobileMenuOpen(false);
                                setActiveMenu(null);
                              }}
                            >
                              {capitalizeLabel(section.title)}
                            </Link>
                          ) : (
                            <h3 className="text-[#184a88] font-medium">
                              {capitalizeLabel(section.title)}
                            </h3>
                          )}
                          <ul className="mt-2 space-y-2 text-sm text-gray-700">
                            {section.items?.length > 0 ? (
                              section.items.map((item, idx) => (
                                <li key={idx}>
                                  <Link
                                    to={item.path}
                                    className="hover:text-[#184a88]"
                                    onClick={() => {
                                      setMobileMenuOpen(false);
                                      setActiveMenu(null);
                                    }}
                                  >
                                    {capitalizeLabel(item.label)}
                                  </Link>
                                </li>
                              ))
                            ) : null}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};
 
export default Navbar;