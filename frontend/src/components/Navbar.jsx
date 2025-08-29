import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className=" absolute text-zinc-900 z-10 bg-transparent w-full h-[10vh] text-xl flex items-center justify-around">
      <div className="flex items-center gap-2 justify-center content-center">
        <ul className="flex items-center justify-center content-center list-none gap-16 ">
          <li className="cursor-pointer" >Home</li>
          <li className="cursor-pointer">About</li>
          <li className="cursor-pointer">Location</li>
          <li className="cursor-pointer">Refer a Patient</li>
        </ul>
      </div>
      <div className="flex gap-3">
        <Link
          to={"/register"}
          className="bg-transparent hover:bg-zinc-800 text-zinc-900 font-semibold hover:text-white py-2 px-4 border border-text-zinc-300 hover:border-transparent rounded"
        >
          register
        </Link>
        <Link
          to={"/login"}
          className="bg-transparent hover:bg-zinc-800 text-zinc-900 font-semibold hover:text-white py-2 px-4 border border-text-zinc-300 hover:border-transparent rounded"
        >
          login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
