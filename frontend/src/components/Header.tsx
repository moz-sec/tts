const Header = () => (
  <header className="bg-white shadow-sm">
    <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">
      <div className="font-bold text-xl">VoiceCraft</div>
      <nav className="space-x-6 hidden md:block">
        <a href="#" className="text-gray-700 hover:text-blue-600">
          Home
        </a>
        <a href="#" className="text-gray-700 hover:text-blue-600">
          Features
        </a>
        <a href="#" className="text-gray-700 hover:text-blue-600">
          Pricing
        </a>
        <a href="#" className="text-gray-700 hover:text-blue-600">
          Contact
        </a>
      </nav>
      <a
        href="#"
        className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold shadow hover:bg-blue-600 transition"
      >
        Get Started
      </a>
    </div>
  </header>
);
export default Header;
