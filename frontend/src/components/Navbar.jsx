function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5">
      <h1 className="text-3xl font-bold text-blue-700">AI Resume Analyzer</h1>

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;
