import "./Navbar.css";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="navbar">
      <button
        type="button"
        className={`nav-toggle ${isOpen ? "is-open" : ""}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
      >
        <span />
        <span />
        <span />
      </button>
      <ul className={`nav-menu ${isOpen ? "is-open" : ""}`}>
        <li>
          <a href="#home" className="anchor-link" onClick={closeMenu}>
            Home
          </a>
        </li>
        <li>
          <a href="#about" className="anchor-link" onClick={closeMenu}>
            About
          </a>
        </li>
        <li>
          <a href="#services" className="anchor-link" onClick={closeMenu}>
            Services
          </a>
        </li>
        <li>
          <a href="#portfolio" className="anchor-link" onClick={closeMenu}>
            Portfolio
          </a>
        </li>
        <li>
          <a href="#contact" className="anchor-link" onClick={closeMenu}>
            Contact Me
          </a>
        </li>
      </ul>
      <div
        className="navbar-contact"
        onClick={() =>
          document.getElementById("contact")?.scrollIntoView({
            behavior: "smooth",
          })
        }
      >
        Contact Me
      </div>
    </div>
  );
};

export default Navbar;
