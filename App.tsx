import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import AttendancePage from './pages/AttendancePage';
import RecapPage from './pages/RecapPage';
import GlobalScanPage from './pages/GlobalScanPage';
import StudentManagementPage from './pages/StudentManagementPage';
import Sidebar from './components/Sidebar';
import { Student, AttendanceHistory, User } from './types';
import { INITIAL_STUDENTS } from './constants';

const App: React.FC = () => {
  // --- Global State ---
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('unklab_12e_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [history, setHistory] = useState<AttendanceHistory>(() => {
    const saved = localStorage.getItem('unklab_12e_history');
    return saved ? JSON.parse(saved) : {};
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('unklab_user');
    return saved ? JSON.parse(saved) : null;
  });

  // --- Persistence ---
  useEffect(() => {
    localStorage.setItem('unklab_12e_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('unklab_12e_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('unklab_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('unklab_user');
    }
  }, [currentUser]);

  // --- Layout Wrapper for Admin ---
  const AdminLayout = ({ children }: { children: React.ReactNode }) => (
    <div className="flex min-h-screen bg-gray-100 font-sans text-gray-900">
      <Sidebar user={currentUser} onLogout={() => setCurrentUser(null)} />
      <div className="flex-1 overflow-auto h-screen">
        {children}
      </div>
    </div>
  );

  return (
    <Router>
      <Routes>
        {/* Public / Login */}
        <Route 
          path="/login" 
          element={
            !currentUser ? (
              <LoginPage 
                students={students} 
                onLogin={(user) => setCurrentUser(user)} 
              />
            ) : (
              <Navigate to={currentUser.role === 'ADMIN' ? '/admin/dashboard' : '/student/dashboard'} replace />
            )
          } 
        />

        {/* Root Redirect */}
        <Route 
          path="/" 
          element={<Navigate to={currentUser ? (currentUser.role === 'ADMIN' ? '/admin/dashboard' : '/student/dashboard') : '/login'} replace />} 
        />

        {/* --- ADMIN ROUTES --- */}
        <Route 
          path="/admin/dashboard" 
          element={
            currentUser?.role === 'ADMIN' ? (
              <AdminLayout>
                <AdminDashboard students={students} history={history} />
              </AdminLayout>
            ) : <Navigate to="/login" />
          } 
        />
        <Route 
          path="/admin/scan" 
          element={
            currentUser?.role === 'ADMIN' ? (
              <AdminLayout>
                <GlobalScanPage 
                  students={students}
                  history={history}
                  setHistory={setHistory}
                />
              </AdminLayout>
            ) : <Navigate to="/login" />
          } 
        />
        <Route 
          path="/admin/attendance" 
          element={
            currentUser?.role === 'ADMIN' ? (
              <AdminLayout>
                <AttendancePage 
                  students={students} 
                  setStudents={setStudents}
                  history={history}
                  setHistory={setHistory}
                />
              </AdminLayout>
            ) : <Navigate to="/login" />
          } 
        />
        <Route 
          path="/admin/students" 
          element={
            currentUser?.role === 'ADMIN' ? (
              <AdminLayout>
                <StudentManagementPage 
                  students={students}
                  setStudents={setStudents}
                />
              </AdminLayout>
            ) : <Navigate to="/login" />
          } 
        />
        <Route 
          path="/admin/recap" 
          element={
            currentUser?.role === 'ADMIN' ? (
              <AdminLayout>
                <RecapPage 
                  students={students} 
                  history={history}
                />
              </AdminLayout>
            ) : <Navigate to="/login" />
          } 
        />

        {/* --- STUDENT ROUTES --- */}
        <Route 
          path="/student/dashboard" 
          element={
            currentUser?.role === 'STUDENT' ? (
              <StudentDashboard 
                user={currentUser} 
                history={history} 
                onLogout={() => setCurrentUser(null)}
              />
            ) : <Navigate to="/login" />
          } 
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;