export type AttendanceStatus = 'H' | 'I' | 'S' | 'A' | null;

export interface Student {
  id: string;
  name: string;
  // In a real app, we would store password hashes. 
  // For this demo, we assume a default password mechanism.
}

export interface AttendanceRecord {
  status: AttendanceStatus;
  remarks: string;
  timestamp?: string;
}

export interface AttendanceHistory {
  [date: string]: {
    [studentId: string]: AttendanceRecord;
  };
}

export type UserRole = 'ADMIN' | 'STUDENT' | null;

export interface User {
  id: string;
  name: string;
  role: UserRole;
}
