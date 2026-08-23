import { Menu, X} from "lucide-react";
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight text-white"
        >
          JENNIFER<span className="text-lime-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#home"
            className="text-sm text-gray-300 transition hover:text-lime-400"
          >
            Home
          </a>

          <a
            href="#about"
            className="text-sm text-gray-300 transition hover:text-lime-400"
          >
            About
          </a>

          <a
            href="#skills"
            className="text-sm text-gray-300 transition hover:text-lime-400"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="text-sm text-gray-300 transition hover:text-lime-400"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="text-sm text-gray-300 transition hover:text-lime-400"
          >
            Contact
          </a>
        </div>

        {/* Social links */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://github.com/Jhenifa"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-2 text-gray-300 transition hover:border-lime-400 hover:text-lime-400"
          >
            <FaGithub size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/jennifer-ezeugwu/"
            className="rounded-full border border-white/10 p-2 text-gray-300 transition hover:border-lime-400 hover:text-lime-400"
          >
            <FaLinkedin size={18} />
          </a>

          <a
            href="#contact"
            className="ml-2 rounded-full bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
          >
            Let's talk
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-white/10 bg-[#0a0a0a] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            <a
              href="#home"
              onClick={closeMenu}
              className="text-gray-300 hover:text-lime-400"
            >
              Home
            </a>

            <a
              href="#about"
              onClick={closeMenu}
              className="text-gray-300 hover:text-lime-400"
            >
              About
            </a>

            <a
              href="#skills"
              onClick={closeMenu}
              className="text-gray-300 hover:text-lime-400"
            >
              Skills
            </a>

            <a
              href="#projects"
              onClick={closeMenu}
              className="text-gray-300 hover:text-lime-400"
            >
              Projects
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="text-gray-300 hover:text-lime-400"
            >
              Contact
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="w-fit rounded-full bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black"
            >
              Let's talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default NavBar;