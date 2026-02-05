import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, LogOut, Camera, ClipboardList, Users } from 'lucide-react';
import { SCHOOL_NAME } from '../constants';

const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800 leading-tight">Admin Panel</h1>
              <p className="text-xs font-bold text-indigo-600 tracking-wider">{SCHOOL_NAME}</p>
            </div>
          </div>
          <button 
            onClick={() => alert('Logout clicked')}
            className="flex items-center gap-2 px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-sm font-medium"
          >
            <LogOut size={16} />
            <span>Keluar</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-10">
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Selamat Datang</h2>
          <p className="text-gray-500 text-lg">Silakan pilih menu untuk mengelola sistem sekolah.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Scanner Global Card */}
          <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
               <Camera size={120} />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-4">Scanner Global</h3>
                <p className="text-indigo-100 mb-8 leading-relaxed">
                  Mode Scan Cepat (Satpam/Piket). Scan semua siswa di satu pintu.
                </p>
              </div>
              <Link 
                to="/scan"
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 w-fit transition-colors"
              >
                <span>Mulai Scan</span>
                <Camera size={18} />
              </Link>
            </div>
          </div>

          {/* Absensi Manual Card */}
          <div className="bg-emerald-500 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
               <ClipboardList size={120} />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-4">Absensi Manual</h3>
                <p className="text-emerald-50 mb-8 leading-relaxed">
                  Rekap daftar hadir per kelas & input manual (Sakit/Izin/Alpa).
                </p>
              </div>
              <Link 
                to="/attendance"
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 w-fit transition-colors"
              >
                <span>Pilih Kelas</span>
                <ClipboardList size={18} />
              </Link>
            </div>
          </div>

          {/* Data Siswa Card */}
          <div className="bg-amber-400 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
               <Users size={120} />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-4">Data Siswa</h3>
                <p className="text-amber-50 mb-8 leading-relaxed">
                  Kelola master data siswa (Tambah/Hapus/Reset Password).
                </p>
              </div>
              <Link 
                to="/students"
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 w-fit transition-colors"
              >
                <span>Buka</span>
                <Users size={18} />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;