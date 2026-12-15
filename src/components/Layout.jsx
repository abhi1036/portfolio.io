import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main className="page-shell">{children || <Outlet />}</main>
      <Footer />
    </div>
  );
}
