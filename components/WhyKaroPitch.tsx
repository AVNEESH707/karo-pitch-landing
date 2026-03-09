import React from "react";

export default function WhyKaroPitch(): JSX.Element {
  const reasons = [
    {
      title: "For Founders",
      points: ["Direct investor access", "Mentorship support", "Curated pitch events", "Funding opportunities"],
      icon: "🚀"
    },
    {
      title: "For Investors",
      points: ["Vetted startups", "Deal flow", "Networking events", "Early-stage opportunities"],
      icon: "💼"
    },
    {
      title: "For Ecosystem",
      points: ["Building India", "Startup community", "Knowledge sharing", "Impact creation"],
      icon: "🌍"
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-r from-purple-500 to-blue-500 flex items-center py-20">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl font-bold text-white mb-6">Why Karo Pitch?</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Designed for everyone in the startup ecosystem
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-10 border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105 animate-fade-in-up text-center"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="text-6xl mb-6">{reason.icon}</div>
              <h3 className="text-3xl font-bold text-white mb-6">{reason.title}</h3>
              <ul className="space-y-3">
                {reason.points.map((point, pIndex) => (
                  <li key={pIndex} className="text-blue-100 text-lg font-medium">
                    ✓ {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
