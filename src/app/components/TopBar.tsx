import logo from "figma:asset/b293bb4d29306483d9a8f858c099890755e2b55d.png";
import { Menu } from "lucide-react";

interface TopBarProps {
  onMenuClick?: () => void;
}

export function TopBar({ onMenuClick }: TopBarProps) {
  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center px-6">
      {/* Mobile menu button - left side */}
      <button 
        onClick={onMenuClick}
        className="md:hidden text-gray-600 hover:text-gray-900 mr-auto"
      >
        <Menu className="size-6" />
      </button>
      
      {/* Centered logo and company name */}
      <div className="flex items-center gap-3 md:absolute md:left-1/2 md:-translate-x-1/2">
        <img src={logo} alt="Logo" className="h-10" />
        <span className="text-sm font-bold text-gray-900 leading-none">NoteDoctor.Ai</span>
      </div>
    </div>
  );
}