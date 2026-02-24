import React from "react";

const About = () => {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-blue-700 text-white py-20 text-center">
        <h1 className="text-4xl font-bold">
          About Transport Management System
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-blue-100">
          Empowering businesses with smart, efficient, and reliable transport
          management solutions.
        </p>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 md:flex items-center">
          <div className="md:w-2/3 overflow-hidden">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdSqj3ynYVfkQM_hRpRDoPZPu1hQ4PZIa0og&s"
              alt="Transport Overview"
              className="rounded-xl shadow-lg"
            />
          </div>
          <div className="md:w-1/2 md:pl-12 mt-10 md:mt-0">
            <h2 className="text-3xl font-bold text-blue-800">
              Who We Are
            </h2>
            <p className="mt-6 text-gray-600">
              Transport Management System is designed to simplify fleet and
              logistics operations. Our platform helps organizations manage
              vehicles, drivers, routes, and schedules in one centralized
              system.
            </p>
            <p className="mt-4 text-gray-600">
              We focus on efficiency, cost reduction, and operational
              transparency through real-time tracking and intelligent route
              optimization.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div className="bg-blue-50 p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold text-blue-700">Our Mission</h3>
            <p className="mt-4 text-gray-600">
              To deliver innovative transport management solutions that enhance
              productivity, improve safety, and reduce operational costs for
              businesses of all sizes.
            </p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold text-blue-700">Our Vision</h3>
            <p className="mt-4 text-gray-600">
              To become a leading digital solution provider in transport and
              fleet management through technology-driven innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50 text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-blue-800">
            Why Choose Us?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-blue-700">
                Real-Time Monitoring
              </h4>
              <p className="mt-4 text-gray-600">
                Track vehicles and routes instantly with live updates.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-blue-700">
                Cost Optimization
              </h4>
              <p className="mt-4 text-gray-600">
                Reduce fuel and operational costs with smart planning tools.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-blue-700">
                Easy Management
              </h4>
              <p className="mt-4 text-gray-600">
                Manage drivers, vehicles, and schedules from one dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-blue-800">
            Meet Our Team
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
            <div className="p-6">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Team Member"
                className="w-32 h-32 mx-auto rounded-full shadow-lg"
              />
              <h4 className="mt-4 text-xl font-semibold text-blue-700">
                John Smith
              </h4>
              <p className="text-gray-500">Project Manager</p>
            </div>

            <div className="p-6">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="Team Member"
                className="w-32 h-32 mx-auto rounded-full shadow-lg"
              />
              <h4 className="mt-4 text-xl font-semibold text-blue-700">
                Sarah Johnson
              </h4>
              <p className="text-gray-500">Lead Developer</p>
            </div>

            <div className="p-6">
              <img
                src="https://randomuser.me/api/portraits/men/65.jpg"
                alt="Team Member"
                className="w-32 h-32 mx-auto rounded-full shadow-lg"
              />
              <h4 className="mt-4 text-xl font-semibold text-blue-700">
                David Lee
              </h4>
              <p className="text-gray-500">Operations Head</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2026 Transport Management System. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;