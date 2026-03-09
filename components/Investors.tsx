import React from "react";

export default function Investors(): JSX.Element {
  const investorTypes = [
    { type: "Angel Investors", count: "50+", icon: "⭐" },
    { type: "VC Firms", count: "20+", icon: "🏢" },
    { type: "Corporate Investors", count: "15+", icon: "💼" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4 text-center">
          Meet Investors Looking for the Next Big Startup
        </h2>
        <p className="text-center text-gray-300 mb-12 max-w-3xl mx-auto text-lg">
          Join a curated network of top-tier investors actively looking to fund innovative startups from across India and Bharat.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {investorTypes.map((inv, index) => (
            <div key={index} className="bg-white bg-opacity-10 backdrop-blur-md p-8 rounded-xl border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300 text-center">
              <div className="text-5xl mb-4">{inv.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{inv.count}</h3>
              <p className="text-gray-300">{inv.type}</p>
            </div>
          ))}
        </div>

        <div className="bg-white bg-opacity-5 backdrop-blur-md p-8 rounded-xl border border-white border-opacity-20 text-center">
          <p className="text-gray-200 leading-relaxed">
            Our investor partners are committed to discovering and supporting the next generation of founders building transformative businesses across D2C, SaaS, Manufacturing, and more.
          </p>
        </div>
      </div>
    </section>
  );
}