import logo from "figma:asset/b293bb4d29306483d9a8f858c099890755e2b55d.png";
import { Menu } from "lucide-react";

interface TopBarProps {
  onMenuClick?: () => void;
}

export function TopBar({ onMenuClick }: TopBarProps) {
  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden text-gray-600 hover:text-gray-900"
        >
          <Menu className="size-6" />
        </button>
        <div className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="h-10" />
          <span className="text-sm font-bold text-gray-900 leading-none">NoteDoctor.Ai</span>
        </div>
      </div>
      
      <div className="hidden md:flex items-center gap-3">
        <div className="text-right">
          <div className="text-sm font-medium text-gray-700">Dr. Sarah Johnson</div>
          <div className="text-xs text-gray-500">sarah.johnson@healthcare.com</div>
        </div>
        <div className="size-10 bg-blue-600 rounded-full flex items-center justify-center">
          <span className="text-sm font-semibold text-white">SJ</span>
        </div>
      </div>

      {/* Mobile avatar only */}
      <div className="md:hidden">
        <div className="size-10 bg-blue-600 rounded-full flex items-center justify-center">
          <span className="text-sm font-semibold text-white">SJ</span>
        </div>
      </div>
    </div>
  );
}