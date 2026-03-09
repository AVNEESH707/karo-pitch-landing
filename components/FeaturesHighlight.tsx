import React from "react";

export default function FeaturesHighlight(): JSX.Element {
  const features = [
    {
      title: "Lightning Fast Access",
      description: "Get directly connected to investors within weeks, not months",
      icon: "⚡"
    },
    {
      title: "Investor Network",
      description: "Access 150+ verified investors actively funding startups",
      icon: "🌟"
    },
    {
      title: "Expert Mentorship",
      description: "Learn from seasoned founders and industry experts",
      icon: "🎓"
    },
    {
      title: "Funding Secured",
      description: "Successfully raise seed to Series A funding rounds",
      icon: "💳"
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-r from-purple-500 to-blue-500 flex items-center py-20">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl font-bold text-white mb-6">Powerful Features for Your Success</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Everything you need to pitch, connect, and grow your startup
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-blue-100 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
