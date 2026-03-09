import React from "react";

export default function HowItWorks(): JSX.Element {
  const steps = [
    { num: 1, title: "Apply with your pitch deck", icon: "📝" },
    { num: 2, title: "Get shortlisted by KaroStartup", icon: "✅" },
    { num: 3, title: "Pitch live to investors", icon: "🎤" },
    { num: 4, title: "Raise funding and scale", icon: "🚀" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4 text-center gradient-text">How It Works</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Follow our simple 4-step process to pitch your startup to top investors</p>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="relative">
              <div className="card text-center hover:shadow-lg">
                <div className="text-5xl mb-4">{step.icon}</div>
                <div className="absolute -top-4 -right-2 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {step.num}
                </div>
                <p className="text-gray-700 font-semibold">{step.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}