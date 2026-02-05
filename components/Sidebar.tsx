import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ScanLine, 
  BookOpenCheck, 
  Users, 
  LogOut, 
  School
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  user: User | null;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, onLogout }) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white';
  };

  return (
    <aside className="w-64 bg-slate-900 text-white h-full hidden md:flex flex-col shadow-xl z-20 sticky top-0">
      {/* Brand */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <School size={24} className="text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight">SIAKAD 12E</h1>
          <p className="text-xs text-slate-400">SMA UNKLAB</p>
        </div>
      </div>

      {/* User Info */}
      <div className="p-6 border-b border-slate-800">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Pengguna</p>
        <p className="font-medium truncate">{user?.name || 'Administrator'}</p>
        <p className="text-xs text-blue-400 mt-1">{user?.role === 'ADMIN' ? 'Super Admin' : 'Siswa'}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <p className="px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider mt-4 mb-2">Menu Utama</p>
        
        <Link to="/admin/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${isActive('/admin/dashboard')}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        <Link to="/admin/scan" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${isActive('/admin/scan')}`}>
          <ScanLine size={20} />
          <span>Terminal Absensi</span>
        </Link>

        <Link to="/admin/attendance" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${isActive('/admin/attendance')}`}>
          <BookOpenCheck size={20} />
          <span>Jurnal Presensi</span>
        </Link>

        <Link to="/admin/students" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${isActive('/admin/students')}`}>
          <Users size={20} />
          <span>Database Pelajar</span>
        </Link>
      </nav>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-red-600 hover:text-white text-slate-300 transition-colors font-medium"
        >
          <LogOut size={18} />
          <span>Keluar Sesi</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;