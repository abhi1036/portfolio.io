import { Link } from "react-router-dom";
export default function NotFound() {
  return <div className="empty-state content-page"><p className="eyebrow">404 / NOT FOUND</p><h1>This page isn't here.</h1><Link className="text-link" to="/">Return home</Link></div>;
}
