import React from "react";
import { PlusIcon } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="bg-base-300 border-base-content/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary font-mono tracking-tighter">
            ThinkBoard
          </h1>

          <div className="flex items-center gap-4">
            <Link
        to="/create"
        className="
          flex items-center gap-2
          px-5 py-2
          rounded-full
          bg-[#00FF9D] text-black font-medium
          hover:bg-[#00e68a]
          hover:shadow-[0_0_20px_#00ff9d99]
          transition-all duration-300
        "
      >
        <PlusIcon className="size-4" />
        New Note
      </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
