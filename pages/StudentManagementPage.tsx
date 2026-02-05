import React, { useState } from 'react';
import { Plus, Search, Trash2, KeyRound, User } from 'lucide-react';
import { Student } from '../types';

interface StudentManagementPageProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
}

const StudentManagementPage: React.FC<StudentManagementPageProps> = ({ students, setStudents }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [newStudentName, setNewStudentName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const generateUsername = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].toLowerCase();
    return (parts[0] + parts[parts.length - 1]).toLowerCase();
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    
    // Generate a unique ID (NIS-like) for the system
    const newId = Math.floor(10000 + Math.random() * 90000).toString();
    const newStudent: Student = { id: newId, name: newStudentName };
    const username = generateUsername(newStudentName);

    setStudents([...students, newStudent]);
    setNewStudentName('');
    setShowAddForm(false);
    alert(`Siswa berhasil ditambahkan!\n\nAkun Login Otomatis:\nUsername: ${username}\nPassword: 12345`);
  };

  const handleDeleteStudent = (id: string, name: string) => {
    if (window.confirm(`Hapus "${name}" dari database?`)) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Database Pelajar</h1>
        <p className="text-slate-500 mt-1">Manajemen data master siswa dan akun login</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input 
                  type="text" 
                  placeholder="Cari siswa..." 
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
              />
          </div>
          <button 
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-md shadow-blue-200 transition-colors w-full md:w-auto justify-center"
          >
              <Plus size={20} />
              Registrasi Siswa Baru
          </button>
      </div>

      {/* Add Form Modal */}
      {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
              <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md animate-fade-in">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4">Registrasi Siswa</h2>
                  <div className="bg-blue-50 p-4 rounded-lg mb-4 text-sm text-blue-800">
                    <p className="font-semibold mb-1">Info Akun Login:</p>
                    <p>Sistem akan membuat akun otomatis dengan format:</p>
                    <ul className="list-disc ml-4 mt-1">
                      <li><strong>Username:</strong> NamaDepan + NamaBelakang (huruf kecil)</li>
                      <li><strong>Password:</strong> 12345</li>
                    </ul>
                  </div>
                  <form onSubmit={handleAddStudent}>
                      <div className="mb-4">
                          <label className="block text-sm font-medium text-slate-700 mb-2">Nama Lengkap</label>
                          <input 
                              type="text" 
                              value={newStudentName}
                              onChange={(e) => setNewStudentName(e.target.value)}
                              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                              placeholder="Contoh: Abraham Markus Gantare"
                              autoFocus
                          />
                      </div>
                      <div className="flex justify-end gap-3">
                          <button 
                              type="button" 
                              onClick={() => setShowAddForm(false)}
                              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                          >
                              Batal
                          </button>
                          <button 
                              type="submit"
                              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                          >
                              Simpan & Buat Akun
                          </button>
                      </div>
                  </form>
              </div>
          </div>
      )}

      {/* Student List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
                      <tr>
                          <th className="px-6 py-4 w-16 text-center">No</th>
                          <th className="px-6 py-4">Nama Siswa</th>
                          <th className="px-6 py-4">Username Login</th>
                          <th className="px-6 py-4 text-center">Password</th>
                          <th className="px-6 py-4 text-center">Aksi</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                      {filteredStudents.map((student, index) => (
                          <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                              <td className="px-6 py-4 text-center text-slate-400 font-medium">{index + 1}</td>
                              <td className="px-6 py-4 font-medium text-slate-800 flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                      <User size={16} />
                                  </div>
                                  <div>
                                    {student.name}
                                    <div className="text-xs text-slate-400 font-normal">NIS/ID: {student.id}</div>
                                  </div>
                              </td>
                              <td className="px-6 py-4">
                                <code className="bg-slate-100 px-2 py-1 rounded text-slate-600 text-sm border border-slate-200">
                                  {generateUsername(student.name)}
                                </code>
                              </td>
                              <td className="px-6 py-4 text-center text-slate-400 text-sm font-mono">
                                12345
                              </td>
                              <td className="px-6 py-4">
                                  <div className="flex items-center justify-center gap-2">
                                      <button 
                                          onClick={() => handleDeleteStudent(student.id, student.name)}
                                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                          title="Hapus Siswa"
                                      >
                                          <Trash2 size={18} />
                                      </button>
                                  </div>
                              </td>
                          </tr>
                      ))}
                      {filteredStudents.length === 0 && (
                          <tr>
                              <td colSpan={5} className="p-12 text-center text-slate-400">
                                  Tidak ada data siswa ditemukan.
                              </td>
                          </tr>
                      )}
                  </tbody>
              </table>
          </div>
      </div>
    </div>
  );
};

export default StudentManagementPage;