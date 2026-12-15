import { ArrowDown, ArrowRight, ArrowUpRight, Cloud, Terminal, Network, Server } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { featuredProjects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";

const focus = [
  { icon: Cloud, title: "Cloud infrastructure", text: "AWS services, deployment patterns and reliable infrastructure." },
  { icon: Terminal, title: "Linux & automation", text: "System administration, shell workflows and Python scripting." },
  { icon: Network, title: "Networking", text: "VPCs, subnets, routing, security groups and connectivity." },
  { icon: Server, title: "Servers & databases", text: "Web servers, private database tiers and application connectivity." },
];

export default function Home() {
  return (
    <div id="top">
      <section className="hero section-space">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="hero-profile"><img src="/profile.jpeg" alt="Abhishek Gadekar" /><p className="eyebrow"><span className="availability-dot" /> CLOUD & DEVOPS ENGINEER · INDIA</p></div>
          <h1>Building reliable systems, <span>one layer at a time.</span></h1>
          <p className="hero-description">{profile.intro}</p>
          <div className="hero-actions">
            <Link to="/projects" className="button button-primary">Explore projects <ArrowUpRight size={17} /></Link>
            <Link to="/contact" className="button button-secondary">Get in touch <ArrowRight size={16} /></Link>
          </div>
          <div className="hero-meta">
            <span><span className="meta-line" /> AWS · Linux · Networking · Python</span>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
          </div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.6 }}>
          <div className="visual-top"><span>INFRASTRUCTURE / OVERVIEW</span><span className="visual-live">● SYSTEMS THINKING</span></div>
          <div className="terminal-window">
            <div className="terminal-bar"><i /><i /><i /><span>abhishek@cloud: ~</span></div>
            <div className="terminal-content">
              <p><span className="terminal-green">➜</span> whoami</p>
              <p className="terminal-output">cloud-engineer</p>
              <p><span className="terminal-green">➜</span> focus --areas</p>
              <p className="terminal-output">aws / linux / networking</p>
              <p className="terminal-output">automation / reliability</p>
              <p><span className="terminal-green">➜</span> status</p>
              <p className="terminal-success">learning · building · shipping<span className="cursor">_</span></p>
            </div>
          </div>
          <div className="visual-caption"><span>Curiosity meets infrastructure.</span><span>01 / 04</span></div>
        </motion.div>
        <a href="#focus" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section id="focus" className="section-space section-border">
        <SectionTitle eyebrow="WHAT I WORK ON" title="Areas of focus" />
        <div className="focus-grid">
          {focus.map(({ icon: Icon, title, text }, index) => (
            <div className="focus-card" key={title}>
              <span className="focus-icon"><Icon size={20} /></span>
              <span className="focus-index">0{index + 1}</span>
              <h3>{title}</h3><p className="muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-space">
        <SectionTitle eyebrow="SELECTED WORK" title="Projects built through practice" link={<Link to="/projects" className="text-link">All projects <ArrowUpRight size={16} /></Link>} />
        <div className="project-grid">
          {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="closing-cta">
        <div><p className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</p><h2>Let's build something dependable.</h2></div>
        <Link to="/contact" className="button button-dark">Start a conversation <ArrowUpRight size={17} /></Link>
      </section>
    </div>
  );
}
