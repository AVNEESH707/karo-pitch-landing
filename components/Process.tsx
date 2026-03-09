import React from "react";

export default function Process(): JSX.Element {
  const features = [
    {
      title: "Free Registration",
      description: "Sign up in minutes and start your journey",
      icon: "📝",
    },
    {
      title: "Submit Pitch Deck",
      description: "Share your business idea and pitch materials",
      icon: "📊",
    },
    {
      title: "Get Selected",
      description: "Our team reviews and curates the best startups",
      icon: "✅",
    },
    {
      title: "Meet Investors",
      description: "Connect with investors at live pitch events",
      icon: "🤝",
    },
    {
      title: "Get Funded",
      description: "Secure investment and scale your startup",
      icon: "🚀",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-white via-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Your Journey to Success</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          From application to funding in 5 simple steps
        </p>

        <div className="relative">
          <div className="hidden md:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300"></div>
          
          <div className="grid md:grid-cols-5 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="relative animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="absolute -top-8 left-auto right-auto w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {index + 1}
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 mt-8">
                  <div className="text-4xl mb-3">{feature.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
