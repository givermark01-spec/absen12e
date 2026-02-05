import React, { useState, useEffect, useRef } from 'react';
import { Camera, CheckCircle2, AlertTriangle, Search, Keyboard, Video, VideoOff } from 'lucide-react';
import { Student, AttendanceHistory } from '../types';
import { Html5QrcodeScanner } from 'html5-qrcode';

interface GlobalScanPageProps {
  students: Student[];
  history: AttendanceHistory;
  setHistory: React.Dispatch<React.SetStateAction<AttendanceHistory>>;
}

const GlobalScanPage: React.FC<GlobalScanPageProps> = ({ students, history, setHistory }) => {
  const [lastScanned, setLastScanned] = useState<{ student: Student, time: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanInput, setScanInput] = useState('');
  const [isCameraMode, setIsCameraMode] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  // --- Logic 1: Barcode Scanner / Manual Input ---
  useEffect(() => {
    if (!isCameraMode) {
      inputRef.current?.focus();
      const interval = setInterval(() => {
        if (document.activeElement !== inputRef.current) {
          inputRef.current?.focus();
        }
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isCameraMode]);

  // --- Logic 2: Camera Scanner ---
  useEffect(() => {
    if (isCameraMode) {
      // Initialize Scanner
      const scanner = new Html5QrcodeScanner(
        "reader",
        { 
          fps: 5, 
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
          showTorchButtonIfSupported: true
        },
        false
      );

      scanner.render(
        (decodedText) => {
          // Success Callback
          processScan(decodedText);
          // Optional: Pause scanning briefly to prevent double scan
          scanner.pause(true); 
          setTimeout(() => scanner.resume(), 1500);
        },
        (errorMessage) => {
          // Error Callback (Ignore mostly to avoid console spam)
        }
      );
      
      scannerRef.current = scanner;

      return () => {
        if (scannerRef.current) {
          scannerRef.current.clear().catch(err => console.error("Failed to clear scanner", err));
        }
      };
    }
  }, [isCameraMode]);

  const processScan = (idOrName: string) => {
    const term = idOrName.trim().toLowerCase();
    if (!term) return;

    // Find student by ID or Name (Approximate)
    const student = students.find(s => 
      s.id === term || s.name.toLowerCase() === term
    );

    if (student) {
      const today = new Date().toISOString().split('T')[0];
      const now = new Date();
      
      setHistory(prev => {
        const dayRecord = prev[today] || {};
        // Prevent spamming attendance if already present
        if (dayRecord[student.id]?.status === 'H') {
           return prev;
        }

        return {
          ...prev,
          [today]: {
            ...dayRecord,
            [student.id]: {
              status: 'H',
              remarks: 'Terminal Absensi',
              timestamp: now.toISOString()
            }
          }
        };
      });

      setLastScanned({ student, time: now.toLocaleTimeString() });
      setError(null);
    } else {
      setError(`Data tidak ditemukan: "${idOrName}"`);
      setLastScanned(null);
    }
    setScanInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      processScan(scanInput);
    }
  };

  return (
    <div className="h-full bg-gray-100 p-8 flex flex-col items-center justify-center">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-3xl overflow-hidden border border-slate-200">
        
        {/* Scanner Visual Header */}
        <div className="bg-slate-900 text-white p-6 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-600 opacity-10 animate-pulse"></div>
          <div className="relative z-10 flex flex-col items-center">
            <h1 className="text-2xl font-bold">Terminal Absensi</h1>
            <p className="text-slate-400 text-sm mt-1">SMA UNKLAB - KELAS 12E</p>
            
            {/* Mode Toggles */}
            <div className="flex bg-slate-800 p-1 rounded-lg mt-4">
              <button
                onClick={() => setIsCameraMode(false)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${!isCameraMode ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                <Keyboard size={16} />
                USB / Manual
              </button>
              <button
                onClick={() => setIsCameraMode(true)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${isCameraMode ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                <Video size={16} />
                Kamera
              </button>
            </div>
          </div>
        </div>

        <div className="p-8">
            
          {isCameraMode ? (
            <div className="mb-8 flex flex-col items-center animate-fade-in">
               <div id="reader" className="w-full max-w-[400px] border-2 border-slate-200 rounded-xl overflow-hidden"></div>
               <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                 <VideoOff size={12} />
                 Pastikan izin kamera browser aktif
               </p>
            </div>
          ) : (
             /* Invisible Input for Barcode Scanner */
            <div className="relative mb-8 animate-fade-in">
                 <input
                    ref={inputRef}
                    type="text"
                    value={scanInput}
                    onChange={(e) => setScanInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 rounded-xl px-4 py-4 outline-none text-xl transition-all text-center font-mono tracking-widest"
                    placeholder="Menunggu scan..."
                    autoFocus={!isCameraMode}
                />
                <div className="absolute right-4 top-4 text-slate-400">
                    <Search size={24} />
                </div>
                <p className="text-xs text-center text-slate-400 mt-2">
                   Gunakan Barcode Scanner USB atau ketik ID secara manual
                </p>
            </div>
          )}
            
          {/* Feedback Area */}
          <div className="min-h-[200px] flex items-center justify-center border-t border-slate-100 pt-6">
            {lastScanned ? (
              <div className="text-center animate-fade-in w-full">
                <div className="bg-green-50 border border-green-100 rounded-2xl p-6 mx-auto max-w-sm">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-3 shadow-sm">
                    <CheckCircle2 size={32} className="text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-1">{lastScanned.student.name}</h2>
                  <p className="text-slate-500 font-mono mb-3">{lastScanned.student.id}</p>
                  <div className="inline-block bg-green-600 text-white px-6 py-1 rounded-full text-sm font-bold shadow-md shadow-green-200">
                    HADIR
                  </div>
                  <p className="text-xs text-slate-400 mt-3">Dicatat: {lastScanned.time}</p>
                </div>
              </div>
            ) : error ? (
              <div className="text-center animate-pulse w-full">
                 <div className="bg-red-50 border border-red-100 rounded-2xl p-6 mx-auto max-w-sm">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-3">
                    <AlertTriangle size={32} className="text-red-600" />
                  </div>
                  <h3 className="text-lg font-bold text-red-600 mb-1">Scan Gagal</h3>
                  <p className="text-slate-600 text-sm">{error}</p>
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-400">
                <p className="text-lg font-medium text-slate-300">Siap Menerima Data</p>
                <p className="text-xs mt-1 opacity-60">Hasil scan akan muncul di sini</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalScanPage;