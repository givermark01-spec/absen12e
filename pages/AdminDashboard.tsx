import React from 'react';
import { Users, UserCheck, UserX, Clock, ArrowRight } from 'lucide-react';
import { Student, AttendanceHistory } from '../types';
import { Link } from 'react-router-dom';

interface AdminDashboardProps {
  students: Student[];
  history: AttendanceHistory;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ students, history }) => {
  // Calculate Stats for Today
  const today = new Date().toISOString().split('T')[0];
  const todayRecord = history[today] || {};
  
  const totalStudents = students.length;
  const presentCount = Object.values(todayRecord).filter(r => r.status === 'H').length;
  const absentCount = Object.values(todayRecord).filter(r => r.status === 'A').length;
  const excusedCount = Object.values(todayRecord).filter(r => ['I', 'S'].includes(r.status || '')).length;
  
  const attendanceRate = totalStudents > 0 ? Math.round((presentCount / totalStudents) * 100) : 0;

  const StatCard = ({ title, value, icon: Icon, color, subtitle }: any) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
      <p className="text-xs text-slate-400">{subtitle}</p>
    </div>
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard Overview</h1>
        <p className="text-slate-500 mt-1">Ringkasan aktivitas absensi hari ini, {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard 
          title="Total Siswa" 
          value={totalStudents} 
          icon={Users} 
          color="bg-blue-500"
          subtitle="Terdaftar di Kelas 12E"
        />
        <StatCard 
          title="Hadir Hari Ini" 
          value={presentCount} 
          icon={UserCheck} 
          color="bg-emerald-500"
          subtitle={`${attendanceRate}% tingkat kehadiran`}
        />
        <StatCard 
          title="Izin / Sakit" 
          value={excusedCount} 
          icon={Clock} 
          color="bg-amber-500"
          subtitle="Memerlukan konfirmasi surat"
        />
        <StatCard 
          title="Tanpa Keterangan" 
          value={absentCount} 
          icon={UserX} 
          color="bg-red-500"
          subtitle="Alpa hari ini"
        />
      </div>

      {/* Recent Activity / Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">Aksi Cepat</h3>
          </div>
          <div className="space-y-4">
            <Link to="/admin/scan" className="block group">
              <div className="flex items-center p-4 bg-slate-50 rounded-xl hover:bg-blue-50 transition-colors border border-slate-100 hover:border-blue-100">
                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <UserCheck size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-800">Buka Terminal Absensi</h4>
                  <p className="text-sm text-slate-500">Mode scan barcode untuk kedatangan siswa</p>
                </div>
                <ArrowRight size={18} className="text-slate-300 group-hover:text-blue-600" />
              </div>
            </Link>

            <Link to="/admin/attendance" className="block group">
              <div className="flex items-center p-4 bg-slate-50 rounded-xl hover:bg-emerald-50 transition-colors border border-slate-100 hover:border-emerald-100">
                <div className="h-10 w-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mr-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Users size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-800">Input Manual Jurnal</h4>
                  <p className="text-sm text-slate-500">Edit status kehadiran secara manual</p>
                </div>
                <ArrowRight size={18} className="text-slate-300 group-hover:text-emerald-600" />
              </div>
            </Link>
          </div>
        </div>

        {/* Mini List of Latest Attendance */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
           <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">Kehadiran Terakhir</h3>
            <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded">Live Feed</span>
          </div>
          <div className="space-y-3">
             {/* We filter the current day record to find latest timestamps */}
             {Object.entries(todayRecord)
                .filter(([_, record]) => record.timestamp)
                .sort((a, b) => (b[1].timestamp || '').localeCompare(a[1].timestamp || ''))
                .slice(0, 5)
                .map(([id, record]) => {
                   const student = students.find(s => s.id === id);
                   return (
                     <div key={id} className="flex items-center justify-between p-3 border-b border-slate-50 last:border-0">
                        <div className="flex items-center gap-3">
                           <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                              {student?.name.charAt(0)}
                           </div>
                           <div>
                              <p className="text-sm font-medium text-slate-800">{student?.name}</p>
                              <p className="text-xs text-slate-500">{record.remarks || 'Hadir'}</p>
                           </div>
                        </div>
                        <span className="text-xs font-mono text-slate-400">
                           {record.timestamp ? new Date(record.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : ''}
                        </span>
                     </div>
                   )
                })
             }
             {Object.keys(todayRecord).length === 0 && (
                <div className="text-center py-8 text-slate-400 text-sm">Belum ada data absensi hari ini.</div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;