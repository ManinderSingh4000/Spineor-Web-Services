import React from "react";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f7f9]">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">

        <h2 className="text-2xl font-semibold text-center mb-6">
          Create your account
        </h2>

        <form className="space-y-5">

          <div>
            <label className="block text-sm mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-[#184a88]"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-[#184a88]"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              placeholder="Create password"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-[#184a88]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#184a88] text-white py-2 rounded-md hover:bg-[#123866]"
          >
            Register
          </button>

        </form>

        <p className="text-center text-sm mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-[#184a88] font-medium">
            Login
          </a>
        </p>

      </div>
    </div>
  );
};

export default Register;