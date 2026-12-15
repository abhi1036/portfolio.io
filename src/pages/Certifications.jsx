import { Award, ExternalLink } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { certifications } from "../data/profile";

export default function Certifications() {
  return (
    <div className="content-page">
      <PageHeader eyebrow="CREDENTIALS" title="Certifications & achievements." description="Verified credentials, training and milestones that support my technical journey." />
      {certifications.length ? (
        <div className="credential-list">
          {certifications.map((item) => <article className="credential-card" key={item.name}><Award size={22} /><div><h3>{item.name}</h3><p className="muted">{item.issuer} · {item.year}</p></div>{item.credentialUrl && <a href={item.credentialUrl} target="_blank" rel="noreferrer"><ExternalLink size={17} /></a>}</article>)}
        </div>
      ) : (
        <div className="empty-state"><Award size={28} /><h2>Credentials will be listed here.</h2><p className="muted">Add your earned certifications and verified credential links in <code>src/data/profile.js</code>. We can also include your NASA Space Apps Challenge participation certificate here once its exact title and details are confirmed.</p></div>
      )}
    </div>
  );
}
