import React from "react";
import {
  FaTruck,
  FaRoute,
  FaUserTie,
  FaChartLine,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";

const services = [
  {
    title: "Fleet Management",
    description:
      "Efficiently manage and monitor all vehicles in real-time with tracking and maintenance alerts.",
    icon: <FaTruck size={28} />,
  },
  {
    title: "Route Optimization",
    description:
      "Smart route planning to reduce fuel costs and improve delivery time.",
    icon: <FaRoute size={28} />,
  },
  {
    title: "Driver Management",
    description:
      "Manage driver records, licenses, schedules, and performance easily.",
    icon: <FaUserTie size={28} />,
  },
  {
    title: "Analytics & Reports",
    description:
      "Generate detailed reports and analytics for better decision making.",
    icon: <FaChartLine size={28} />,
  },
  {
    title: "Secure System",
    description:
      "Advanced security and authentication system to protect your data.",
    icon: <FaShieldAlt size={28} />,
  },
  {
    title: "24/7 Support",
    description:
      "Round-the-clock technical and customer support assistance.",
    icon: <FaClock size={28} />,
  },
];

const OurServices = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1601582589907-f92af5ed9db8?auto=format&fit=crop&w=1600&q=80')",
        }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 py-16 px-6 w-full">
        
        {/* Heading */}
        <div className="text-center mb-14 text-white">
          <h1 className="text-4xl md:text-5xl font-bold">
            Our Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-gray-200">
            Powerful solutions designed to optimize and manage your entire
            transport system efficiently.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2 text-white"
            >
              <div className="text-indigo-400 mb-4">
                {service.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {service.title}
              </h3>

              <p className="text-sm text-gray-200">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurServices;