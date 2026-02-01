import { useState } from "react";
import { Sidebar } from "@/app/components/Sidebar";
import { TopBar } from "@/app/components/TopBar";
import { PriorAuthView } from "@/app/components/PriorAuthView";
import { FileExportView } from "@/app/components/FileExportView";
import { UploadView } from "@/app/components/UploadView";

export default function App() {
  const [activeView, setActiveView] = useState<"upload" | "auth" | "export">("auth");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="size-full flex flex-col bg-[#F8F9FB]">
      <TopBar onMenuClick={() => setIsMobileSidebarOpen(true)} />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar 
          activeView={activeView} 
          onViewChange={setActiveView}
          isMobileOpen={isMobileSidebarOpen}
          onClose={() => setIsMobileSidebarOpen(false)}
        />
        
        <main className="flex-1 overflow-auto">
          {activeView === "auth" && <PriorAuthView />}
          {activeView === "upload" && <UploadView />}
          {activeView === "export" && <FileExportView />}
        </main>
      </div>
    </div>
  );
}