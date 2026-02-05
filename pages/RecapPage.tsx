import React from 'react';
import { Student, AttendanceHistory } from '../types';
import { generateRecapData, exportToCSV } from '../utils/exportUtils';
import { FileSpreadsheet, Printer, ArrowLeft, LayoutDashboard } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RecapPageProps {
  students: Student[];
  history: AttendanceHistory;
}

const RecapPage: React.FC<RecapPageProps> = ({ students, history }) => {
  const recapData = generateRecapData(students, history);

  const handlePrint = () => {
    window.print();
  };

  const handleExportExcel = () => {
    const headers = ['No', 'Nama Siswa', 'Hadir', 'Izin', 'Sakit', 'Alpa', 'Total Kehadiran'];
    const rows = recapData.map(d => [
      d.no, `"${d.name}"`, d.h, d.i, d.s, d.a, d.total
    ]);
    exportToCSV(rows, 'Rekapan_Absensi_12E', headers);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 no-print">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <Link to="/dashboard" className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors" title="Dashboard">
                <LayoutDashboard size={20} className="text-gray-700" />
            </Link>
             <Link to="/attendance" className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors" title="Kembali">
                <ArrowLeft size={20} className="text-gray-700" />
            </Link>
            <div>
                <h1 className="text-3xl font-bold text-gray-800">Rekapan Kehadiran</h1>
                <p className="text-gray-500">Kelas 12E - SMA Unklab</p>
            </div>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleExportExcel}
            className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
          >
            <FileSpreadsheet size={18} />
            <span>Ekspor Excel</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
          >
            <Printer size={18} />
            <span>Cetak Rekapan</span>
          </button>
        </div>
      </div>

      {/* Print Header */}
      <div className="hidden print-only mb-6 text-center border-b-2 pb-4 border-black">
        <h1 className="text-2xl font-bold uppercase">Laporan Rekapan Kehadiran Siswa</h1>
        <h2 className="text-xl">Kelas 12E - SMA Unklab</h2>
        <p className="text-sm mt-1">Dicetak pada: {new Date().toLocaleDateString('id-ID')}</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider border-b border-gray-200">
                <th className="p-4 w-16 text-center">No</th>
                <th className="p-4">Nama Siswa</th>
                <th className="p-4 text-center text-green-700 bg-green-50">Hadir</th>
                <th className="p-4 text-center text-blue-700 bg-blue-50">Izin</th>
                <th className="p-4 text-center text-yellow-700 bg-yellow-50">Sakit</th>
                <th className="p-4 text-center text-red-700 bg-red-50">Alpa</th>
                <th className="p-4 text-center">Total Entri</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recapData.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors text-sm">
                  <td className="p-4 text-center font-medium text-gray-500">{row.no}</td>
                  <td className="p-4 font-medium text-gray-800">{row.name}</td>
                  <td className="p-4 text-center font-bold text-green-600 bg-green-50/30">{row.h}</td>
                  <td className="p-4 text-center font-bold text-blue-600 bg-blue-50/30">{row.i}</td>
                  <td className="p-4 text-center font-bold text-yellow-600 bg-yellow-50/30">{row.s}</td>
                  <td className="p-4 text-center font-bold text-red-600 bg-red-50/30">{row.a}</td>
                  <td className="p-4 text-center font-semibold text-gray-600">{row.total}</td>
                </tr>
              ))}
              {recapData.length === 0 && (
                <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-400">Belum ada data kehadiran yang tersimpan.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 no-print">
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <h3 className="font-bold text-blue-900 mb-2">Informasi</h3>
              <p className="text-sm text-blue-700">
                  Data ini diakumulasikan dari semua tanggal yang telah disimpan di halaman utama. Gunakan tombol "Cetak Rekapan" untuk membuat laporan fisik (PDF/Kertas).
              </p>
          </div>
      </div>
    </div>
  );
};

export default RecapPage;