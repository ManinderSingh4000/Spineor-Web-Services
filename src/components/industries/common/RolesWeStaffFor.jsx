import React from 'react';
import RoleCard from './RoleCard';

const RolesWeStaffFor = ({ 
 rolesHeading,
 rolesdescription,
 rolesSubtitle,
  roles,
  lastLine = true

}) => {
 

  const displayRoles = roles.length > 0 ? roles : "No roles available at the moment.ssss";

  console.log("roles",roles)

  return (
    <section className=" bg-[#ffffff]">
      <div className="max-w-7xl mx-auto  py-10 md:py-16 px-6">
        {/* Heading */}
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">
          {rolesHeading}
        </h2>
        <h5 className="text-xl font-semibold mb-5 text-center">
          {rolesSubtitle}
        </h5>
        {/* Subtitle */}
        <p className="text-lg text-gray-600 text-center mb-8">
          {rolesdescription}
        </p>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-5">
          {displayRoles.map((role) => (
            <RoleCard
              key={role.id}
              title={role.title}
              // icon={role.icon}
            />
          ))}
        </div>
{  lastLine &&  <p className="text-lg text-gray-600 text-center ">Our goal is not simply to fill positions but to help organizations build technology teams capable of driving innovation and sustainable growth.</p>}
      </div>
    </section>
  );
};

export default RolesWeStaffFor;