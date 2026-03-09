import React from "react";

export default function CallToActionGradient(): JSX.Element {
  return (
    <section className="min-h-screen bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center py-20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 text-center max-w-4xl px-6 animate-fade-in-up">
        <h2 className="text-6xl font-bold text-white mb-8 leading-tight">
          Your Startup Journey Starts Here
        </h2>
        
        <p className="text-2xl text-blue-100 mb-12 font-light">
          Join thousands of Indian founders connecting with investors and securing funding
        </p>

        <div className="flex justify-center gap-6 flex-wrap mb-12">
          <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 shadow-lg transform hover:scale-105 transition-all duration-300">
            Apply as Founder
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-purple-600 transform hover:scale-105 transition-all duration-300">
            Partner as Investor
          </button>
        </div>

        <p className="text-blue-100 text-lg">
          💡 Take the first step towards your success story
        </p>
      </div>
    </section>
  );
}
