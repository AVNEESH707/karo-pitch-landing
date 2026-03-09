import React from "react";

export default function CTA(): JSX.Element {
  return (
    <section className="relative py-32 bg-gradient-cta text-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

      <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
        <h2 className="text-5xl font-bold mb-8 animate-fade-in-up leading-tight">Ready to Pitch Your Startup?</h2>

        <p className="text-lg text-blue-100 mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Join thousands of founders building the future
        </p>

        <div className="flex justify-center gap-4 flex-wrap animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <button className="btn-primary bg-white text-indigo-600 hover:bg-blue-50 shadow-lg font-semibold">
            Apply Now
          </button>

          <button className="btn-primary border-2 border-white text-white hover:bg-white hover:text-indigo-600 font-semibold">
            Partner With Us
          </button>
        </div>
      </div>
    </section>
  );
}