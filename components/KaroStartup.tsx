import React from "react";

export default function KaroStartup(): JSX.Element {
  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-8 text-center gradient-text">About KaroStartup</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Stat 1 */}
          <div className="card text-center">
            <h3 className="text-5xl font-bold text-indigo-600 mb-2">1000+</h3>
            <p className="text-gray-700 font-semibold">Startup Stories Published</p>
            <p className="text-gray-500 text-sm mt-2">Inspiring founder journeys shared every month</p>
          </div>

          {/* Stat 2 */}
          <div className="card text-center">
            <h3 className="text-5xl font-bold text-purple-600 mb-2">50K+</h3>
            <p className="text-gray-700 font-semibold">Founder Community</p>
            <p className="text-gray-500 text-sm mt-2">Active entrepreneurs across India connected</p>
          </div>

          {/* Stat 3 */}
          <div className="card text-center">
            <h3 className="text-5xl font-bold text-indigo-600 mb-2">5 Years</h3>
            <p className="text-gray-700 font-semibold">Building India's Startup Ecosystem</p>
            <p className="text-gray-500 text-sm mt-2">From storytelling to funding platform</p>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl p-8 shadow-soft border border-indigo-100">
          <p className="text-center text-lg text-gray-700 leading-relaxed">
            KaroStartup is India's largest startup storytelling platform, dedicated to amplifying founder voices and building connections within the startup ecosystem. Over 5 years, we've shared thousands of inspiring startup journeys and built a thriving community of entrepreneurs. Now, with <span className="font-bold text-indigo-600">Karo Pitch</span>, we're taking the next step — creating direct pathways for founders to meet investors and secure funding.
          </p>
        </div>
      </div>
    </section>
  );
}
