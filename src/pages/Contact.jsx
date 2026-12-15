import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <div className="content-page">
      <PageHeader eyebrow="CONTACT" title="Let's connect." description="Open to conversations about entry-level cloud, infrastructure, DevOps and cloud support opportunities." />
      <div className="contact-layout">
        <div className="contact-copy"><h2>Have an opportunity or want to discuss a project?</h2><p className="muted">The best way to reach me is by email or LinkedIn. I am happy to talk about cloud infrastructure, Linux, AWS projects and engineering opportunities.</p><a className="button button-primary" href={`mailto:${profile.email}`}>Send an email <ArrowUpRight size={17} /></a></div>
        <div className="contact-card">
          <a href={`mailto:${profile.email}`} className="contact-row"><span><Mail size={19} /></span><div><small>Email</small><strong>{profile.email}</strong></div><ArrowUpRight size={16} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-row"><span><Linkedin size={19} /></span><div><small>LinkedIn</small><strong>Professional profile</strong></div><ArrowUpRight size={16} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="contact-row"><span><Github size={19} /></span><div><small>GitHub</small><strong>Code & repositories</strong></div><ArrowUpRight size={16} /></a>
          <div className="contact-row"><span><MapPin size={19} /></span><div><small>Location</small><strong>{profile.location}</strong></div></div>
        </div>
      </div>
    </div>
  );
}
