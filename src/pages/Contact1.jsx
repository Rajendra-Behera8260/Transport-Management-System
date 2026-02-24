import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">
            Contact Transport Management System
          </h1>
          <p className="text-gray-600 mt-4">
            We are here to help you manage your transport operations smoothly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 bg-white p-8 rounded-2xl shadow-lg">
          
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-700">
              Send Us a Message
            </h2>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-blue-600 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-semibold mb-6">
              Contact Information
            </h2>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Phone />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-4">
                <Mail />
                <span>support@transportms.com</span>
              </div>

              <div className="flex items-center gap-4">
                <MapPin />
                <span>Bhubaneswar, Odisha, India</span>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm opacity-90">
                Our team is available 24/7 to assist with fleet management,
                logistics tracking, and operational support.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}