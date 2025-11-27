export interface Student {
  id: number;
  code: string; // Mã sổ (SBN...)
  studentName: string;
  studentId: string; // The small blue ID under name
  hasStudentInfo: boolean;
  hasTeacherInfo: boolean;
  hasAssessment: boolean;
  hasYearEndComment: boolean;
  // Extended Profile Info
  gender?: 'Nam' | 'Nữ';
  dob?: string;
  class?: string;
  parentName?: string;
  phone?: string;
  address?: string;
  status?: 'Đang học' | 'Nghỉ học' | 'Bảo lưu';
  avatar?: string;
}

export interface User {
  name: string;
  avatar?: string;
}