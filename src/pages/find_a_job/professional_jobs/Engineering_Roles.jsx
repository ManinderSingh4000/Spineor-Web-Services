import React from "react";

const Engineering_Roles = ({
  title = "roles we're currently recruiting for.",
  rolesTitle = "see all roles in engineering",
  roles = [
    "Engineering Manager",
    "Engineering Lead",
    "HOD Engineering",
    "Engineering Coordinator",
    "Electrical Engineering Manager",
    "Mechanical Engineer",
    "DGM Process Engineering",
    "Senior Design Engineer",
    "Head of Engineering",
    "Senior Security Engineer",
    "Electrical Design Engineer",
    "Plant Head",
  ],
}) => {
  return (
    <section className="bg-[#f5f6f7] py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 gap-16">
        <div className="flex gap-10 flex-col md:flex-row">
          {/* LEFT */}
          <h2 className="text-[26px] tracking-[-1px] leading-[30px] w-full md:w-[calc(18/58*100%)] text-[#0f1941]">
            {title}
          </h2>
          {/* RIGHT */}
        <div className="flex-1">

          <h3 className="text-[#1a2b49] text-xl font-medium mb-6">
            {rolesTitle}
          </h3>

          {/* LIST */}
          <ol className="flex-col flex gap-2.5 mt-5 list-decimal pl-5">

            {roles.map((role, i) => (
              <li key={i} className="pl-1 text-lg ">
                {role}
              </li>
            ))}

          </ol>
            
          {/* BUTTON */}
          <a href="/jobs">

          <button className="mt-4 h-[60px] min-w-[120px] text-lg leading-[56px] rounded-full px-8 border-2 border-[#2175d9] text-[#2175d9] hover:bg-[#175197] hover:text-[#fff]">
            see all available jobs
          </button>
          </a>

        </div>
        </div>
      </div>
    </section>
  );
};

export default Engineering_Roles;