import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, Save, UserPlus, FileText, 
  Trash2, CheckCircle2, AlertCircle
} from 'lucide-react';
import { Student, AttendanceStatus, AttendanceRecord, AttendanceHistory } from '../types';
import { exportToCSV } from '../utils/exportUtils';

interface AttendancePageProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  history: AttendanceHistory;
  setHistory: React.Dispatch<React.SetStateAction<AttendanceHistory>>;
}

const AttendancePage: React.FC<AttendancePageProps> = ({ 
  students, 
  setStudents, 
  history, 
  setHistory 
}) => {
  const [currentDate, setCurrentDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [currentData, setCurrentData] = useState<Record<string, AttendanceRecord>>({});
  const [isSaved, setIsSaved] = useState(false);

  // Load data when date changes
  useEffect(() => {
    if (history[currentDate]) {
      setCurrentData(history[currentDate]);
      setIsSaved(true);
    } else {
      // Initialize empty if no history
      const initial: Record<string, AttendanceRecord> = {};
      students.forEach(s => {
        initial[s.id] = { status: null, remarks: '' };
      });
      setCurrentData(initial);
      setIsSaved(false);
    }
  }, [currentDate, history, students.length]);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setCurrentData(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], status, timestamp: new Date().toISOString() }
    }));
    setIsSaved(false);
  };

  const handleRemarkChange = (studentId: string, remarks: string) => {
    setCurrentData(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], remarks }
    }));
    setIsSaved(false);
  };

  const markAllPresent = () => {
    const updated = { ...currentData };
    students.forEach(s => {
      updated[s.id] = { ...updated[s.id], status: 'H', timestamp: new Date().toISOString() };
    });
    setCurrentData(updated);
    setIsSaved(false);
  };

  const saveAttendance = () => {
    setHistory(prev => ({
      ...prev,
      [currentDate]: currentData
    }));
    setIsSaved(true);
  };

  const exportCurrentToExcel = () => {
    const headers = ['No', 'Tanggal', 'Nama Siswa', 'Status', 'Keterangan'];
    const rows = students.map((s, i) => {
      const record = currentData[s.id] || { status: null, remarks: '' };
      return [
        i + 1,
        currentDate,
        `"${s.name}"`,
        record.status || '-',
        `"${record.remarks}"`
      ];
    });
    exportToCSV(rows, `Absensi_12E_${currentDate}`, headers);
  };

  const getStatusColor = (status: AttendanceStatus) => {
    switch (status) {
      case 'H': return 'bg-green-100 text-green-700 border-green-300';
      case 'I': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'S': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'A': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-white text-slate-400 border-slate-200';
    }
  };

  return (
    <div className="p-8">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Jurnal Presensi</h1>
          <p className="text-slate-500 mt-1">Manajemen kehadiran harian kelas 12E</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center bg-white border border-slate-200 rounded-xl px-4 py-2 shadow-sm">
                <Calendar size={18} className="text-slate-500 mr-2" />
                <input 
                    type="date" 
                    value={currentDate}
                    onChange={(e) => setCurrentDate(e.target.value)}
                    className="outline-none text-slate-700 bg-transparent font-medium"
                />
            </div>
            
            <Link 
                to="/admin/recap" 
                className="flex items-center px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl hover:bg-indigo-100 font-medium transition-colors border border-indigo-100"
            >
                <FileText size={18} className="mr-2" />
                Lihat Rekapan
            </Link>
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 mb-6 flex flex-col md:flex-row justify-between items-center gap-4 sticky top-0 z-10 backdrop-blur-md bg-white/90 supports-[backdrop-filter]:bg-white/60">
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <button 
                onClick={markAllPresent}
                className="flex items-center justify-center px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium"
            >
                <CheckCircle2 size={16} className="mr-2" />
                Hadir Semua
            </button>
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto justify-end">
             <button 
                onClick={exportCurrentToExcel}
                className="flex items-center justify-center px-4 py-2 text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium"
            >
                Ekspor Harian (Excel)
            </button>
            <button 
                onClick={saveAttendance}
                className={`flex items-center justify-center px-6 py-2 rounded-lg text-white font-medium transition-all shadow-md ${isSaved ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
                <Save size={18} className="mr-2" />
                {isSaved ? 'Tersimpan' : 'Simpan Perubahan'}
            </button>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
                <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-16">No</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Siswa</th>
                        <th className="px-6 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider w-64">Status</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Keterangan</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {students.map((student, index) => {
                        const record = currentData[student.id] || { status: null, remarks: '' };
                        return (
                            <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                                    {index + 1}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                    {student.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex justify-center space-x-1 bg-slate-50 p-1 rounded-lg w-fit mx-auto border border-slate-100">
                                        {(['H', 'I', 'S', 'A'] as AttendanceStatus[]).map((status) => (
                                            <button
                                                key={status}
                                                onClick={() => handleStatusChange(student.id, status)}
                                                className={`w-8 h-8 rounded-md text-xs font-bold transition-all transform hover:scale-105 focus:outline-none border ${
                                                    record.status === status 
                                                    ? getStatusColor(status) + ' shadow-sm'
                                                    : 'text-slate-300 border-transparent hover:bg-slate-200'
                                                }`}
                                            >
                                                {status}
                                            </button>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <input 
                                        type="text" 
                                        value={record.remarks}
                                        onChange={(e) => handleRemarkChange(student.id, e.target.value)}
                                        placeholder="-"
                                        className="w-full text-sm border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:outline-none bg-transparent px-2 py-1 transition-colors"
                                    />
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
        
        {/* Empty State */}
        {students.length === 0 && (
            <div className="p-12 text-center text-slate-400">
                <AlertCircle size={48} className="mx-auto mb-4 opacity-50" />
                <p>Tidak ada data siswa dalam database.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default AttendancePage;