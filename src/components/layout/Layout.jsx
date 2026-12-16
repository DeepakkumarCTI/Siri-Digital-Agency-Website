import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppWidget from "../common/WhatsAppWidget";

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#080f35] text-white">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
