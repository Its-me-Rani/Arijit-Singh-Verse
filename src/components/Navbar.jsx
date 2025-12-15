import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        
        <h1 className="text-2xl font-bold text-purple-400">
          Arijit Singh
        </h1>

        <div className="space-x-6 text-lg">
          <Link to="/" className="hover:text-purple-300">Home</Link>
          <Link to="/events" className="hover:text-purple-300">Events</Link>
          <Link to="/contact" className="hover:text-purple-300">Contact</Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
