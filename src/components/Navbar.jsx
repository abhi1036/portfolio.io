import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";

const links = [
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/skills", "Skills"],
  ["/certifications", "Certifications"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark">AG</span>
          <span>{profile.name}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              {label}
            </NavLink>
          ))}
          <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer">
            Resume <ArrowUpRight size={15} />
          </a>
        </nav>
        <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav container" aria-label="Mobile navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={close} className="mobile-nav-link">{label}</NavLink>
          ))}
          <a className="mobile-nav-link" href={profile.resume}>Download resume</a>
        </nav>
      )}
    </header>
  );
}
