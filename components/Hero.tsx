export default function Hero(): JSX.Element {
  return (
    <section className="relative py-32 bg-gradient-hero text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
      <div className="absolute -bottom-8 right-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 className="text-6xl font-bold mb-6 animate-fade-in-up leading-tight">
          Pitch Your Startup to India's Top Investors
        </h1>

        <p className="max-w-2xl mx-auto mb-10 text-lg text-blue-100 animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.1s' }}>
          Karo Pitch helps founders across India connect with investors
          and raise funding through curated startup pitch events.
        </p>

        <div className="flex justify-center gap-4 flex-wrap animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <button className="btn-primary bg-white text-indigo-600 hover:bg-blue-50 shadow-lg">
            Apply to Pitch
          </button>

          <button className="btn-primary border-2 border-white text-white hover:bg-white hover:text-indigo-600">
            Explore Startups
          </button>
        </div>
      </div>
    </section>
  );
}