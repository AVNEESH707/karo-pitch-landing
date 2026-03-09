import React from "react";

export default function Benefits(): JSX.Element {
  const benefits = [
    {
      title: "Direct Access to Investors",
      description: "Connect with curated angel investors, VCs, and corporate investors looking for the next big opportunity.",
      icon: "🎯",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Structured Pitch Events",
      description: "Pitch your startup in a professional setting with mentorship and real-time investor feedback.",
      icon: "🎤",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Startup Discovery Platform",
      description: "Get featured and discovered by investors actively seeking startups in your category.",
      icon: "🔍",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Mentorship & Support",
      description: "Access guidance from experienced founders and industry experts throughout your journey.",
      icon: "🤝",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Funding Opportunities",
      description: "Raise seed funding, Series A, or growth capital from investors eager to back Bharat startups.",
      icon: "💰",
      color: "from-yellow-500 to-amber-500"
    },
    {
      title: "Community & Network",
      description: "Join a thriving community of founders, investors, and industry leaders across India.",
      icon: "🌐",
      color: "from-indigo-500 to-violet-500"
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl font-bold mb-4">Why Choose Karo Pitch?</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive support designed to help founders succeed
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`bg-gradient-to-br ${benefit.color} p-0.5 rounded-2xl h-full`}>
                <div className="bg-slate-800 rounded-2xl p-8 h-full group-hover:bg-slate-700 transition-all duration-300 transform group-hover:scale-105">
                  <div className="text-5xl mb-4">{benefit.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
