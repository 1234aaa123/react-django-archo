import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav-brand">
        Arch<span className="brand-accent">Studio</span>
      </div>
      <button className="nav-toggle" onClick={() => setOpen(!open)}>☰</button>
      <nav className={open ? "nav-menu open" : "nav-menu"}>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/portfolio">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}
