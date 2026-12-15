import { motion } from "framer-motion";

export default function PageHeader({ eyebrow, title, description }) {
  return (
    <motion.div className="page-header" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="page-description">{description}</p>}
    </motion.div>
  );
}
