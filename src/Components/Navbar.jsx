import { useState } from "react";
import { Code2 } from "lucide-react";
import Hero from "./Hero";
import Resume from "../assets/Resume.pdf";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = ["About", "Skills", "Projects", "Achievements", "Contact"];

  return (
    <nav className="fixed w-full top-0 z-50 bg-gray-900/70 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
  <Code2 className="text-blue-400" size={28} />
  <h1 className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
    Manish.dev
  </h1>
</a>


        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-sm font-medium">
          {menuItems.map((item) => (
            <li key={item} className="relative group">
              <a
                href={`#${item.toLowerCase()}`}
                className="transition text-gray-300 hover:text-white"
              >
                {item}
              </a>

              {/* underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] 
                bg-gradient-to-r from-blue-400 to-purple-500 
                transition-all duration-300 group-hover:w-full">
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a href={Resume} target="_blank" rel="noopener noreferrer" 
  className="hidden md:block px-5 py-2 rounded-full text-sm font-semibold
  bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition"
>
  Resume
</a>


        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-200 focus:outline-none"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gray-900/90 backdrop-blur border-t border-white/10">
          <ul className="flex flex-col text-center py-4 space-y-4">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-gray-300 hover:text-white transition"
              >
                {item}
              </a>
            ))}

         <a href={Resume} target="_blank" rel="noopener noreferrer" className="mx-auto w-fit px-6 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-500 to-purple-600">Resume</a>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
