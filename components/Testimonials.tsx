import React from "react";

export default function Testimonials(): JSX.Element {
  const testimonials = [
    {
      name: "Raj Kumar",
      company: "TechStart Solutions",
      quote: "Karo Pitch connected us with investors who believed in our vision. We raised our first round in just 3 months!",
      avatar: "👨‍💼",
      category: "SaaS Founder"
    },
    {
      name: "Priya Singh",
      company: "GreenVibe D2C",
      quote: "The mentorship and investor network at Karo Pitch was exactly what we needed to scale our business.",
      avatar: "👩‍💼",
      category: "D2C Founder"
    },
    {
      name: "Arjun Patel",
      company: "AgroTech Innovations",
      quote: "As a Tier-2 city founder, I never thought I'd have access to top investors. Karo Pitch made it possible!",
      avatar: "👨‍🌾",
      category: "AgriTech Founder"
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl font-bold mb-4 gradient-text">Success Stories</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from founders who've already raised funding through Karo Pitch
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-indigo-600 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex items-center mb-6">
                <div className="text-5xl">{testimonial.avatar}</div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-indigo-600 font-semibold">{testimonial.company}</p>
                  <p className="text-xs text-gray-500">{testimonial.category}</p>
                </div>
              </div>
              <p className="text-gray-700 italic leading-relaxed">"{testimonial.quote}"</p>
              <div className="mt-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
