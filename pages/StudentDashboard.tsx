import React from 'react';
import QRCode from 'react-qr-code';
import { User, AttendanceHistory } from '../types';
import { LogOut, Calendar, Clock, CheckCircle2, XCircle, AlertCircle, HelpCircle } from 'lucide-react';
import { SCHOOL_NAME } from '../constants';

interface StudentDashboardProps {
  user: User;
  history: AttendanceHistory;
  onLogout: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, history, onLogout }) => {
  // Sort dates descending
  const sortedDates = Object.keys(history).sort((a, b) => b.localeCompare(a));

  // Calculate stats
  let h = 0, i = 0, s = 0, a = 0;
  sortedDates.forEach(date => {
    const status = history[date][user.id]?.status;
    if (status === 'H') h++;
    if (status === 'I') i++;
    if (status === 'S') s++;
    if (status === 'A') a++;
  });
  const total = h + i + s + a;
  const percentage = total > 0 ? Math.round((h / total) * 100) : 0;

  const getStatusBadge = (status: string | null) => {
    switch(status) {
      case 'H': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"><CheckCircle2 size={12} className="mr-1"/> Hadir</span>;
      case 'I': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"><HelpCircle size={12} className="mr-1"/> Izin</span>;
      case 'S': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800"><AlertCircle size={12} className="mr-1"/> Sakit</span>;
      case 'A': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800"><XCircle size={12} className="mr-1"/> Alpa</span>;
      default: return <span className="text-gray-400">-</span>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded text-white">
                <Calendar size={20} />
              </div>
              <span className="font-bold text-slate-800 tracking-tight">Portal Siswa {SCHOOL_NAME}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-600 hidden sm:block">Halo, {user.name}</span>
              <button 
                onClick={onLogout}
                className="text-slate-400 hover:text-red-600 transition-colors"
                title="Keluar"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Column: ID Card */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-800 p-4 text-center">
                <h3 className="text-white font-bold tracking-widest text-sm uppercase">Kartu Pelajar Digital</h3>
              </div>
              <div className="p-6 flex flex-col items-center">
                <div className="w-24 h-24 bg-slate-100 rounded-full mb-4 flex items-center justify-center text-3xl font-bold text-slate-400">
                  {user.name.charAt(0)}
                </div>
                <h2 className="text-lg font-bold text-slate-900 text-center leading-tight mb-1">{user.name}</h2>
                <p className="text-sm text-slate-500 font-mono mb-6">ID: {user.id}</p>
                
                <div className="bg-white p-2 border-2 border-slate-100 rounded-xl mb-4">
                  <QRCode value={user.id} size={140} />
                </div>
                <p className="text-xs text-center text-slate-400 max-w-[200px]">
                  Tunjukkan QR Code ini pada scanner di sekolah untuk melakukan absensi.
                </p>
              </div>
            </div>

            <div className="bg-blue-600 rounded-2xl shadow-lg p-6 text-white">
               <h3 className="font-bold text-lg mb-1">Statistik Kehadiran</h3>
               <p className="text-blue-200 text-sm mb-4">Semester Ini</p>
               <div className="flex items-end gap-2">
                  <span className="text-5xl font-bold">{percentage}%</span>
                  <span className="mb-2 text-blue-200 font-medium">Hadir</span>
               </div>
               <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
                  <div className="bg-white/20 rounded p-2">
                    <div className="font-bold">{i}</div>
                    <div className="text-[10px] uppercase opacity-70">Izin</div>
                  </div>
                  <div className="bg-white/20 rounded p-2">
                    <div className="font-bold">{s}</div>
                    <div className="text-[10px] uppercase opacity-70">Sakit</div>
                  </div>
                  <div className="bg-white/20 rounded p-2">
                    <div className="font-bold">{a}</div>
                    <div className="text-[10px] uppercase opacity-70">Alpa</div>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Column: History */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Riwayat Kehadiran</h3>
                <Clock size={18} className="text-slate-400" />
              </div>
              <div className="divide-y divide-slate-100">
                {sortedDates.map(date => {
                  const record = history[date][user.id];
                  if (!record) return null;
                  return (
                    <div key={date} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-slate-100 p-2 rounded-lg text-slate-500 font-bold text-xs text-center min-w-[50px]">
                          <span className="block text-lg">{new Date(date).getDate()}</span>
                          <span className="uppercase">{new Date(date).toLocaleString('default', { month: 'short' })}</span>
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{new Date(date).toLocaleDateString('id-ID', { weekday: 'long' })}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <Clock size={10} />
                            {record.timestamp ? new Date(record.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(record.status)}
                        {record.remarks && (
                          <p className="text-xs text-slate-400 mt-1 max-w-[150px] truncate">{record.remarks}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
                {sortedDates.length === 0 && (
                  <div className="p-12 text-center text-slate-400">
                    Belum ada riwayat kehadiran.
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;