import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="font-sans">
      {/* Navbar
      <nav className="bg-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Transport Management System</h1>
          <div className="space-x-6 hidden md:flex">
            <a href="#" className="hover:text-gray-200">Home</a>
            <a href="#" className="hover:text-gray-200">Services</a>
            <a href="#" className="hover:text-gray-200">About</a>
            <a href="#" className="hover:text-gray-200">Contact</a>
          </div>
          <button className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100">
            Login
          </button>
        </div>
      </nav> */}

      {/* Hero Section */}
      <section className="bg-blue-50 py-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-blue-800 leading-tight">
              Smart & Efficient Transport Management
            </h2>
            <p className="mt-6 text-gray-600">
              Manage vehicles, drivers, routes, and schedules efficiently with our
              powerful Transport Management System.
            </p>
            <div className="mt-8">
              <button className="bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-800">
                Get Started
              </button>
              <button className="ml-4 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300">
                Learn More
              </button>
            </div>
          </div>

          <div className="md:w-1/2 mt-10 md:mt-0">
            <img
              src="https://images.unsplash.com/photo-1502877338535-766e1452684a"
              alt="Transport"
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-blue-800">Our Features</h3>
          <p className="text-gray-500 mt-4">
            Powerful tools to manage your transport operations
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
            <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-blue-700">
                Vehicle Management
              </h4>
              <p className="mt-4 text-gray-600">
                Track and manage all vehicles in real-time.
              </p>
            </div>

            <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-blue-700">
                Driver Scheduling
              </h4>
              <p className="mt-4 text-gray-600">
                Assign drivers and manage duty schedules efficiently.
              </p>
            </div>

            <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-blue-700">
                Route Optimization
              </h4>
              <p className="mt-4 text-gray-600">
                Optimize routes to save fuel and delivery time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-blue-700 py-16 text-white text-center">
        <h3 className="text-3xl font-bold">
          Ready to Streamline Your Transport Operations?
        </h3>
        <p className="mt-4 text-blue-100">
          Join us today and take full control of your fleet.
        </p>
        <Link to={"/signup"}>
          <button className="mt-6 bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
          Sign Up Now
        </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2026 Transport Management System. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;