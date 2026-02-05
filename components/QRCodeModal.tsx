import React, { useEffect, useState } from 'react';
import QRCode from 'react-qr-code';
import { X, Smartphone, RefreshCw } from 'lucide-react';
import { Student } from '../types';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  date: string;
  onSimulateScan: (studentId: string) => void;
  students: Student[];
}

const QRCodeModal: React.FC<QRCodeModalProps> = ({ isOpen, onClose, date, onSimulateScan, students }) => {
  const [scanMessage, setScanMessage] = useState<string>('');

  if (!isOpen) return null;

  // Since this is a client-side demo without a backend, we simulate the "Auto Update" 
  // feature requested by the user.
  const handleSimulateRandomScan = () => {
    const randomStudent = students[Math.floor(Math.random() * students.length)];
    onSimulateScan(randomStudent.id);
    setScanMessage(`${randomStudent.name} berhasil melakukan scan!`);
    setTimeout(() => setScanMessage(''), 3000);
  };

  // The QR value would essentially be the URL to a student portal in a real app
  const qrValue = `https://smaunklab.edu/attendance/scan?class=12E&date=${date}`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={24} />
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">QR Code Presensi</h2>
          <p className="text-gray-600 mb-6">Tanggal: {date}</p>

          <div className="bg-white p-4 border-2 border-gray-200 rounded-lg inline-block mb-6">
            <QRCode 
              value={qrValue}
              size={200}
              level="H"
            />
          </div>

          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 mb-6">
            <Smartphone size={16} />
            <span>Siswa scan menggunakan Google Lens</span>
          </div>

          {/* Simulation Controls for Demo Purposes */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <p className="text-xs text-blue-800 mb-3 font-semibold uppercase tracking-wider">
              Simulator (Demo Only)
            </p>
            <p className="text-xs text-blue-600 mb-3">
              Karena ini adalah demo tanpa server, gunakan tombol di bawah untuk mensimulasikan siswa yang sedang scan barcode.
            </p>
            <button
              onClick={handleSimulateRandomScan}
              className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors"
            >
              <RefreshCw size={16} />
              <span>Simulasi Siswa Scan Barcode</span>
            </button>
            {scanMessage && (
              <div className="mt-2 text-green-600 text-sm font-medium animate-pulse">
                {scanMessage}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeModal;