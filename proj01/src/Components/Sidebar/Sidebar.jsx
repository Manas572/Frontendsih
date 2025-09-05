import React, { useState } from "react";
import { Menu, Circle } from "lucide-react";

function Sidebar() {
  const [expandable, setExpandable] = useState(false);

  return (
    <div
      className={`min-h-screen inline-flex flex-col justify-start p-4 bg-[#f0f4f9] sidebar transition-all duration-300 ${
        expandable ? "w-64" : "w-20"
      }`}
    >
      <Menu
        className="w-10 cursor-pointer"
        onClick={() => setExpandable((prev) => !prev)}
      />
      {expandable && (
        <div className="mt-4">
          <p className="mt-2 text-black">Choose Language</p>
        </div>
      )}
    </div>
  );
}

export default Sidebar;
