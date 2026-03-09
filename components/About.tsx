import React from "react";

export default function About(): JSX.Element {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-8 text-center gradient-text">About Karo Pitch</h2>

        <div className="space-y-6">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-xl border-l-4 border-indigo-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">The Challenge</h3>
            <p className="text-gray-700 leading-relaxed">
              Thousands of founders across India — especially from Tier-2, Tier-3 cities and Bharat — are building real, revenue-generating businesses. Yet they struggle with a critical problem: <strong>lack of access to investors, mentorship, and visibility</strong>.
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-xl border-l-4 border-purple-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Solution</h3>
            <p className="text-gray-700 leading-relaxed">
              <strong>Karo Pitch</strong> is a platform where early-stage founders connect directly with investors through curated pitch events and a discovery platform. We bridge the gap between ambitious founders and capital, enabling them to raise funding and scale their businesses.
            </p>
          </div>

          <div className="bg-gradient-to-r from-pink-50 to-indigo-50 p-8 rounded-xl border-l-4 border-pink-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To become <strong>India's most accessible startup discovery and funding platform</strong> — empowering founders from all corners of Bharat to connect with investors, access mentorship, and build transformative businesses.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}