import React from "react";
import { Link } from "react-router-dom";
import { Droplet } from "lucide-react";

export default function Header() {
  return (
    <header className="shadow sticky z-50 top-0">
      <nav className="bg-violet-100 border-gray-200 px-4 lg:px-6 py-2.5">
        <div className="flex justify-center items-center mx-auto max-w-screen-xl">
          <Link to="/" className="flex items-center space-x-2">
            <Droplet className="h-8 w-8 text-violet-700" />
            <span className="text-xl font-bold text-violet-800">Jal Shakti</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
