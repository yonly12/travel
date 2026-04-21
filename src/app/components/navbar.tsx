import { Search, TreePine, User, CalendarCheck } from "lucide-react";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
}

export function Navbar({ searchQuery, onSearchChange }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <TreePine className="w-6 h-6 text-[#2563EB]" />
          <span className="text-[#2563EB] text-lg" style={{ fontWeight: 700 }}>강원숙소</span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md hidden sm:flex items-center bg-gray-50 rounded-full px-4 py-2 border border-gray-200">
          <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
          <input
            type="text"
            placeholder="지역, 숙소명 검색"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-transparent outline-none w-full text-sm placeholder-gray-400"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-sm text-gray-700 transition-colors">
            <User className="w-4 h-4" />
            <span className="hidden md:inline">로그인/가입</span>
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-sm text-gray-700 transition-colors">
            <CalendarCheck className="w-4 h-4" />
            <span className="hidden md:inline">나의 예약</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
