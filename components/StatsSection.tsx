import React from "react";

export default function StatsSection(): JSX.Element {
  const stats = [
    { number: "2000+", label: "Founders Connected", icon: "👥" },
    { number: "150+", label: "Investors Participated", icon: "💼" },
    { number: "$50M+", label: "Funding Raised", icon: "💵" },
    { number: "95%", label: "Success Rate", icon: "🎯" },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="text-5xl mb-3">{stat.icon}</div>
              <h3 className="text-4xl font-bold text-white mb-2">{stat.number}</h3>
              <p className="text-indigo-100 font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
