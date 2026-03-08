import { FileText, Upload, FileDown, Home, LogOut } from "lucide-react";
import { cn } from "@/app/components/ui/utils";

interface SidebarProps {
  activeView: "upload" | "auth" | "export";
  onViewChange: (view: "upload" | "auth" | "export") => void;
  isMobileOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ activeView, onViewChange, isMobileOpen, onClose }: SidebarProps) {
  const navItems = [
    { id: "auth" as const, icon: FileText, label: "Prior Authorization" },
    { id: "upload" as const, icon: Upload, label: "Upload File" },
    { id: "export" as const, icon: FileDown, label: "File Export" },
  ];

  const handleNavClick = (view: "upload" | "auth" | "export") => {
    onViewChange(view);
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "w-24 bg-white border-r border-gray-200 flex flex-col items-center gap-4 pt-[152px] md:pt-[152px]",
        "md:relative md:translate-x-0 transition-transform duration-300 ease-in-out",
        "fixed left-0 top-0 h-full z-50 pt-20",
        isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        {/* User Avatar at top */}
        <div className="mb-4">
          <div className="size-12 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold text-white">SJ</span>
          </div>
        </div>

        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <div key={item.id} className="flex flex-col items-center gap-4">
              <button
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  "w-12 h-12 flex items-center justify-center rounded-lg transition-colors relative group",
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
                )}
                title={item.label}
              >
                <Icon className="size-5" />
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-r" />
                )}
              </button>
              {index < navItems.length - 1 && (
                <div className="w-12 h-px bg-gray-200" />
              )}
            </div>
          );
        })}

        {/* Divider */}
        <div className="w-12 h-px bg-gray-200" />

        {/* Logout Button */}
        <button
          className="w-12 h-12 flex items-center justify-center rounded-lg transition-colors text-gray-400 hover:bg-gray-50 hover:text-gray-600"
          title="Logout"
        >
          <LogOut className="size-5" />
        </button>
      </aside>
    </>
  );
}