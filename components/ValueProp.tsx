import React from "react";

export default function ValueProp(): JSX.Element {
  const values = [
    {
      title: "Democratizing Access",
      description: "Breaking barriers for founders from Tier-2, Tier-3 cities and Bharat",
      icon: "🚪"
    },
    {
      title: "Building Connections",
      description: "Direct, meaningful relationships between founders and investors",
      icon: "🔗"
    },
    {
      title: "Accelerating Growth",
      description: "Fast-track your business from idea to Series A funding",
      icon: "📈"
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center py-20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-6xl font-bold text-white mb-6 leading-tight">
            The Platform Built for Bharat's Founders
          </h2>
          <p className="text-2xl text-blue-50 max-w-3xl mx-auto font-light">
            No gatekeepers. No boundaries. Just opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-6xl mb-4">{value.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-3">{value.title}</h3>
              <p className="text-blue-50 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-12 border border-white border-opacity-20 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Startup?</h3>
          <p className="text-lg text-blue-50 mb-8 max-w-2xl mx-auto">
            Join thousands of Indian founders who are already pitching to investors and securing funding through Karo Pitch.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="btn-primary bg-white text-purple-600 hover:bg-blue-50 shadow-lg font-bold">
              Start Your Journey
            </button>
            <button className="btn-primary border-2 border-white text-white hover:bg-white hover:text-purple-600 font-bold">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
