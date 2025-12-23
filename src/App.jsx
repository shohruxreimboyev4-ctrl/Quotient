import React, { useState } from "react";
import Header from "./components/Header";
import BreadCrumb from "./components/BreadCrumb";
import Sidebar from "./components/Sidebar";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header toggleSidebar={toggleSidebar} />
      <BreadCrumb />

      {/* Container 1440px, markazga joylashgan */}
      <div className="max-w-[1440px] mx-auto flex gap-6 p-4">
        {/* Sidebar */}
        {isSidebarOpen && (
          <div className="flex-shrink-0">
            <Sidebar />
          </div>
        )}

        {/* Dashboard content */}
        <main className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Content
          </h1>
          <p className="text-gray-600 mt-2">Bu yerda asosiy content bo'ladi</p>

          {/* Misol uchun cardlar */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            <div className="p-4 bg-white rounded-lg shadow">Card 1</div>
            <div className="p-4 bg-white rounded-lg shadow">Card 2</div>
            <div className="p-4 bg-white rounded-lg shadow">Card 3</div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
