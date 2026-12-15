import { ArrowUpRight, Target, BookOpen, Wrench } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { profile } from "../data/profile";

export default function About() {
  return (
    <div className="content-page">
      <PageHeader eyebrow="ABOUT ME" title="A little about how I work." description="An engineering graduate interested in the systems that keep applications running." />
      <div className="about-layout">
        <div className="about-main">
          <p className="lead">{profile.about}</p>
          <p className="muted">My approach is hands-on: understand the fundamentals, build a working environment, test failure cases, troubleshoot what breaks, and document what I learn. I am particularly interested in cloud operations, infrastructure, Linux and automation.</p>
          <p className="muted">I am currently focused on developing practical skills for an entry-level Cloud / DevOps or Cloud Support role, while continuing to strengthen my Python and backend development foundation.</p>
          <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
        </div>
        <aside className="about-aside">
          <div className="aside-item"><Target size={20} /><div><h3>Current direction</h3><p>Cloud infrastructure & operations</p></div></div>
          <div className="aside-item"><Wrench size={20} /><div><h3>Learning by doing</h3><p>Hands-on labs and deployable projects</p></div></div>
          <div className="aside-item"><BookOpen size={20} /><div><h3>Always improving</h3><p>Linux, AWS, networking and automation</p></div></div>
        </aside>
      </div>
      <div className="callout-note"><strong>My working principle</strong><p>Build it, understand it, break it safely, troubleshoot it, and document it.</p></div>
    </div>
  );
}
