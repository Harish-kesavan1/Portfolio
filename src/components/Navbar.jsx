import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className=" border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">

        {/* Top Bar */}
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="text-xl font-semibold text-gray-900">
            MyPortfolio
          </div>

          {/* Mobile Menu Button (DEFAULT) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl text-gray-700 md:hidden"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>

          {/* Desktop Menu (ONLY FROM md) */}
          <div className="hidden md:flex space-x-8">
            <a className="nav-link" href="#">Home</a>
            <a className="nav-link" href="#">About</a>
            <a className="nav-link" href="#">Projects</a>
            <a className="nav-link" href="#">Contact</a>
          </div>

        </div>
      </div>

      {/* Mobile Menu (DEFAULT VISIBLE WHEN OPEN) */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200">
          <a className="mobile-link" href="#">Home</a>
          <a className="mobile-link" href="#">About</a>
          <a className="mobile-link" href="#">Projects</a>
          <a className="mobile-link" href="#">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
