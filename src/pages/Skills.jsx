import { Cloud, Terminal, Network, Code2, Database, GitBranch } from "lucide-react";
import PageHeader from "../components/PageHeader";

const groups = [
  { icon: Cloud, title: "Cloud & AWS", level: "Hands-on project experience", skills: ["EC2", "VPC", "Subnets", "Internet Gateway", "NAT Gateway", "Security Groups", "ALB", "Auto Scaling", "RDS", "S3", "CloudWatch", "SNS", "CloudTrail"] },
  { icon: Terminal, title: "Linux & system administration", level: "Practical lab experience", skills: ["Ubuntu", "Linux CLI", "Users & groups", "Permissions", "SSH", "Bash scripting", "Apache"] },
  { icon: Network, title: "Networking", level: "Practical fundamentals", skills: ["TCP/IP", "Public & private subnets", "Routing", "DNS fundamentals", "Ports", "Firewall rules", "Network troubleshooting"] },
  { icon: Code2, title: "Programming & automation", level: "Working knowledge", skills: ["Python", "Bash", "JavaScript", "PHP", "React", "Node.js"] },
  { icon: Database, title: "Databases", level: "Project experience", skills: ["MySQL", "PostgreSQL", "MongoDB", "SQL", "Database users & privileges"] },
  { icon: GitBranch, title: "Developer tools", level: "Regular use", skills: ["Git", "GitHub", "VS Code", "WSL 2", "Vite"] },
];

export default function Skills() {
  return (
    <div className="content-page">
      <PageHeader eyebrow="TOOLKIT" title="Skills & technologies." description="A practical toolkit built through projects, labs and continuous learning. Skill levels are described by experience rather than self-assigned percentages." />
      <div className="skills-grid">
        {groups.map(({ icon: Icon, title, level, skills }) => (
          <article className="skill-card" key={title}>
            <div className="skill-card-heading"><span className="focus-icon"><Icon size={20} /></span><div><h2>{title}</h2><p className="muted small">{level}</p></div></div>
            <div className="tag-list">{skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
