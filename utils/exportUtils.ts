import { Student, AttendanceHistory, AttendanceStatus } from '../types';

export const exportToCSV = (
  data: any[],
  filename: string,
  headers: string[]
) => {
  const csvContent = [
    headers.join(','),
    ...data.map(row => row.join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const generateRecapData = (
  students: Student[],
  history: AttendanceHistory
) => {
  // Simple monthly summary logic
  return students.map((student, index) => {
    let h = 0, i = 0, s = 0, a = 0;
    
    // Iterate all dates in history
    Object.keys(history).forEach(date => {
      const record = history[date][student.id];
      if (record) {
        if (record.status === 'H') h++;
        if (record.status === 'I') i++;
        if (record.status === 'S') s++;
        if (record.status === 'A') a++;
      }
    });

    return {
      no: index + 1,
      name: student.name,
      h, i, s, a,
      total: h + i + s + a
    };
  });
};