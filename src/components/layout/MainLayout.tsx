import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useWebSocketSimulator } from "../../hooks/useWebSocketSimulator";

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  // Initialize WebSocket simulator
  useWebSocketSimulator(true);

  return (
    <div className="flex h-screen bg-(--bg) text-(--text) transition-colors duration-300">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-3 sm:p-4 md:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>

    </div>
  );
}
