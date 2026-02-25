"use client";

import { useState } from "react";
import Sidebar from "@/components/home_page_component/SideBar";
import Navbar from "@/components/home_page_component/Navbar";
import Footer from "@/components/home_page_component/Footer";

export default function LayoutShell({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
    
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

   
      <div
        className={`
          min-h-screen flex flex-col
          transition-all duration-200
          ${isSidebarOpen ? "pl-44" : "pl-12"}
        `}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </>
  );
}
