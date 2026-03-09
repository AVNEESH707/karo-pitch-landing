import React from "react";

export default function Categories(): JSX.Element {
  const categories = [
    { name: "D2C Brands", icon: "🛍️", color: "from-pink-500 to-rose-500" },
    { name: "Consumer Startups", icon: "🎯", color: "from-blue-500 to-indigo-500" },
    { name: "MSMEs", icon: "🏭", color: "from-amber-500 to-orange-500" },
    { name: "SaaS Startups", icon: "💻", color: "from-purple-500 to-pink-500" },
    { name: "Manufacturing", icon: "🔧", color: "from-gray-500 to-slate-600" },
    { name: "Bharat Startups", icon: "🇮🇳", color: "from-green-500 to-emerald-500" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4 text-center gradient-text">Who Can Apply</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">We support founders from diverse sectors building the future of India</p>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat, index) => (
            <div key={index} className={`bg-gradient-to-br ${cat.color} p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-white text-center`}>
              <div className="text-5xl mb-4">{cat.icon}</div>
              <h3 className="text-xl font-bold">{cat.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}