import React, { useState } from 'react';
import { School, User, Lock, ArrowRight, ShieldCheck, GraduationCap } from 'lucide-react';
import { Student, User as AppUser, UserRole } from '../types';
import { SCHOOL_NAME } from '../constants';

interface LoginPageProps {
  students: Student[];
  onLogin: (user: AppUser) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ students, onLogin }) => {
  const [role, setRole] = useState<UserRole>('STUDENT');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const generateStudentUsername = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].toLowerCase();
    // Combine First Name + Last Name (lowercase)
    return (parts[0] + parts[parts.length - 1]).toLowerCase();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (role === 'ADMIN') {
      // Logic Admin: Username 'admin', Password 'admin123'
      if (username === 'admin' && password === 'admin123') {
        onLogin({
          id: 'admin',
          name: 'Administrator',
          role: 'ADMIN'
        });
      } else {
        setError('Username atau password admin salah.');
      }
    } else {
      // Logic Siswa
      // Username: Nama Depan + Nama Belakang (lowercase)
      // Password: '12345'
      
      const inputUsername = username.toLowerCase().trim();
      
      const student = students.find(s => {
        const studentUsername = generateStudentUsername(s.name);
        return studentUsername === inputUsername;
      });

      if (student && password === '12345') {
        onLogin({
          id: student.id,
          name: student.name,
          role: 'STUDENT'
        });
      } else {
        setError('Username tidak ditemukan atau password salah. Gunakan NamaDepanNamaBelakang (huruf kecil) dan password default 12345.');
      }
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-blue-600 relative overflow-hidden flex-col justify-between p-12 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-blue-600 to-blue-900"></div>
        <div className="relative z-10 flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
            <School size={32} />
          </div>
          <span className="text-2xl font-bold tracking-tight">{SCHOOL_NAME}</span>
        </div>
        
        <div className="relative z-10 max-w-lg">
          <h1 className="text-5xl font-bold mb-6 leading-tight">Sistem Absensi Digital Kelas 12E</h1>
          <p className="text-blue-100 text-xl leading-relaxed">
            Platform terintegrasi untuk manajemen kehadiran, pelacakan real-time, dan rekapitulasi otomatis.
          </p>
        </div>

        <div className="relative z-10 text-sm text-blue-200">
          &copy; {new Date().getFullYear()} {SCHOOL_NAME} Digital System.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Selamat Datang</h2>
            <p className="text-slate-500">Silakan masuk ke akun Anda</p>
          </div>

          {/* Role Toggle */}
          <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
            <button
              onClick={() => { setRole('STUDENT'); setError(''); setUsername(''); setPassword(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all ${
                role === 'STUDENT' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <GraduationCap size={18} />
              Portal Siswa
            </button>
            <button
              onClick={() => { setRole('ADMIN'); setError(''); setUsername(''); setPassword(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all ${
                role === 'ADMIN' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <ShieldCheck size={18} />
              Portal Admin
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {role === 'ADMIN' ? 'Username Admin' : 'Username Siswa'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder={role === 'ADMIN' ? 'admin' : 'cth: abrahamgantare'}
                  required
                />
              </div>
              {role === 'STUDENT' && (
                <p className="text-xs text-slate-400 mt-1">Format: namadepan+namabelakang (huruf kecil)</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
              {role === 'STUDENT' && (
                <p className="text-xs text-slate-400 mt-1 text-right">Default: 12345</p>
              )}
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-start gap-2 animate-pulse">
                <span className="block w-1.5 h-1.5 bg-red-600 rounded-full mt-1.5 shrink-0"></span>
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-blue-200"
            >
              <span>Masuk Sekarang</span>
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;