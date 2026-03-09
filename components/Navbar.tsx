export default function Navbar(): JSX.Element {
  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-6 py-4 bg-white shadow-soft backdrop-blur-md bg-opacity-95">
      <h1 className="text-2xl font-bold gradient-text">Karo Pitch</h1>

      <div className="flex items-center gap-8">
        <a href="#startups" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200">
          Startups
        </a>

        <a href="#investors" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200">
          Investors
        </a>

        <button className="btn-primary-solid">
          Apply
        </button>
      </div>
    </nav>
  );
}