import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-5 bg-[#FAF7F2] border-b border-black/5">
      {/* LEFT: Logo Section */}
      <div className="flex items-center cursor-pointer">
        <h1 className="text-xl md:text-2xl tracking-tight">
          <span className="font-serif text-[#4A4A41]">Peachtree </span>
          <span className="font-serif italic text-[#C18C7E]">Therapy</span>
        </h1>
      </div>

      {/* RIGHT: Links and Button */}
      <div className="flex items-center gap-8 md:gap-12">
        {/* Navigation Links - Desktop */}
        <ul className="hidden lg:flex items-center gap-10 text-[11px] font-medium tracking-[0.2em] text-[#4A4A41]">
          <li className="cursor-pointer hover:text-black transition-colors">HOME</li>
          <li className="cursor-pointer hover:text-black transition-colors">MY STORY</li>
          <li className="cursor-pointer hover:text-black transition-colors">MEET MANHAL</li>
          <li className="cursor-pointer hover:text-black transition-colors">SERVICES</li>
        </ul>

        {/* CTA Button */}
        <button className="bg-[#B17860] hover:bg-[#96634d] text-white px-7 py-4 text-[11px] font-bold tracking-[0.2em] transition-all duration-300">
          BOOK WITH ME
        </button>
      </div>
    </nav>
  );
};

export default Navbar;