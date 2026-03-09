import React from "react";

export default function Startups(): JSX.Element {
  const startups = [
    { name: "EcoKart", category: "D2C", desc: "Sustainable eco-friendly products brand", badge: "🌿" },
    { name: "FarmConnect", category: "AgriTech", desc: "Direct farmer to consumer supply chain", badge: "🌾" },
    { name: "BuildTech", category: "SaaS", desc: "Construction project management tools", badge: "🏗️" },
    { name: "MediServe", category: "HealthTech", desc: "On-demand home healthcare platform", badge: "⚕️" },
    { name: "EduFlow", category: "EdTech", desc: "Skill development for Bharat youth", badge: "📚" },
    { name: "FinTech Plus", category: "FinTech", desc: "Financial services for small businesses", badge: "💰" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4 text-center gradient-text">Featured Startups</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Meet the innovative founders building India's future</p>

        <div className="grid md:grid-cols-3 gap-6">
          {startups.map((s, index) => (
            <div key={index} className="card border-l-4 border-indigo-500 hover:shadow-xl">
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{s.badge}</span>
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold">
                  {s.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{s.name}</h3>
              <p className="text-gray-600 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}