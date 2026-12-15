import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="muted small">Building, learning, and improving one system at a time.</p>
        </div>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
          <a href="#top" className="back-top">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} {profile.name}. Built with React.</div>
    </footer>
  );
}
