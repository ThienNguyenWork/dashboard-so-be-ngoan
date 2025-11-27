
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { FilterSection } from './components/FilterSection';
import { StudentTable } from './components/StudentTable';
import { StudentInfoModal } from './components/StudentInfoModal';
import { TeacherInfoModal } from './components/TeacherInfoModal';
import { AssessmentModal } from './components/AssessmentModal';
import { YearEndAssessmentModal } from './components/YearEndAssessmentModal';
import { Dashboard } from './components/Dashboard';
import { StudentRecords } from './components/StudentRecords';
import { StudentListModal } from './components/StudentListModal';
import { StudentSummaryModal } from './components/StudentSummaryModal';
import { AssessmentReminderModal, HealthAlertModal, EventDetailModal } from './components/DashboardModals';
import { MOCK_STUDENTS } from './constants';
import { Student } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('kindergarten'); // 'dashboard', 'records', 'kindergarten', 'nursery'

  const [isStudentInfoModalOpen, setIsStudentInfoModalOpen] = useState(false);
  const [isTeacherInfoModalOpen, setIsTeacherInfoModalOpen] = useState(false);
  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false);
  const [isYearEndAssessmentModalOpen, setIsYearEndAssessmentModalOpen] = useState(false);
  
  // Dashboard Interaction State
  const [isStudentListModalOpen, setIsStudentListModalOpen] = useState(false);
  const [studentListTitle, setStudentListTitle] = useState('');
  const [studentListCategory, setStudentListCategory] = useState<'success' | 'warning' | 'danger' | 'info'>('info');
  const [studentListData, setStudentListData] = useState<Student[]>([]);

  // Specialized Dashboard Modals
  const [isAssessmentReminderModalOpen, setIsAssessmentReminderModalOpen] = useState(false);
  const [isHealthAlertModalOpen, setIsHealthAlertModalOpen] = useState(false);
  const [isEventDetailModalOpen, setIsEventDetailModalOpen] = useState(false);

  // Summary View State (New)
  const [isStudentSummaryModalOpen, setIsStudentSummaryModalOpen] = useState(false);
  const [selectedSummaryStudent, setSelectedSummaryStudent] = useState<Student | null>(null);

  // Helper to determine title based on view
  const getPageTitle = () => {
    switch(activeView) {
      case 'dashboard': return 'Tổng quan trường học';
      case 'records': return 'Danh sách hồ sơ học sinh';
      case 'kindergarten': return 'Sổ Bé Ngoan - Trẻ Mẫu Giáo';
      case 'nursery': return 'Sổ Bé Ngoan - Nhà Trẻ';
      default: return 'Quản lý học sinh';
    }
  };

  const handleDashboardCategoryClick = (category: string, type: 'success' | 'warning' | 'danger' | 'info') => {
      setStudentListTitle(category);
      setStudentListCategory(type);
      
      // Simulate filtering logic based on category string
      // In a real app, you would fetch specific data from API
      let filtered = [];
      if (category.includes('bình thường')) {
          filtered = MOCK_STUDENTS; // Mocking a larger list
          // Duplicate list to test pagination
          filtered = [...filtered, ...filtered, ...filtered];
      } else if (category.includes('nhẹ cân') || category.includes('sốt')) {
          filtered = [MOCK_STUDENTS[2]]; 
      } else if (category.includes('Béo phì')) {
          filtered = [MOCK_STUDENTS[3]];
      } else if (category.includes('chưa hoàn thành')) {
          filtered = MOCK_STUDENTS.filter((_, i) => i > 1);
      } else {
          filtered = MOCK_STUDENTS;
      }

      setStudentListData(filtered);
      setIsStudentListModalOpen(true);
  };

  const handleViewSummary = (student: Student) => {
    setSelectedSummaryStudent(student);
    setIsStudentSummaryModalOpen(true);
  };

  const renderContent = () => {
    switch(activeView) {
        case 'dashboard':
            return (
              <Dashboard 
                onCategoryClick={handleDashboardCategoryClick} 
                onAssessmentClick={() => setIsAssessmentReminderModalOpen(true)}
                onHealthClick={() => setIsHealthAlertModalOpen(true)}
                onEventClick={() => setIsEventDetailModalOpen(true)}
              />
            );
        case 'records':
            return (
                <StudentRecords 
                    onViewDetail={handleViewSummary}
                />
            );
        case 'kindergarten':
        case 'nursery':
            return (
                <>
                    <FilterSection />
                    <StudentTable 
                        onEditStudentInfo={() => setIsStudentInfoModalOpen(true)}
                        onEditTeacherInfo={() => setIsTeacherInfoModalOpen(true)}
                        onEditAssessment={() => setIsAssessmentModalOpen(true)}
                        onEditYearEndAssessment={() => setIsYearEndAssessmentModalOpen(true)}
                    />
                </>
            );
        default:
            return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex font-sans">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      
      <div className="flex-1 ml-64 flex flex-col">
        <Header />
        
        <main className="flex-1 mt-16 p-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-center text-gray-800 text-lg font-bold mb-6">
              {getPageTitle()}
            </h2>
            
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Modals */}
      <StudentInfoModal 
        isOpen={isStudentInfoModalOpen} 
        onClose={() => setIsStudentInfoModalOpen(false)} 
      />
      <TeacherInfoModal 
        isOpen={isTeacherInfoModalOpen}
        onClose={() => setIsTeacherInfoModalOpen(false)}
      />
      <AssessmentModal
        isOpen={isAssessmentModalOpen}
        onClose={() => setIsAssessmentModalOpen(false)}
      />
      <YearEndAssessmentModal
        isOpen={isYearEndAssessmentModalOpen}
        onClose={() => setIsYearEndAssessmentModalOpen(false)}
      />

      {/* Drill-down List Modal from Dashboard */}
      <StudentListModal 
        isOpen={isStudentListModalOpen}
        onClose={() => setIsStudentListModalOpen(false)}
        title={studentListTitle}
        categoryType={studentListCategory}
        students={studentListData}
        onViewStudentDetail={handleViewSummary}
      />

      {/* Specialized Dashboard Modals */}
      <AssessmentReminderModal 
        isOpen={isAssessmentReminderModalOpen}
        onClose={() => setIsAssessmentReminderModalOpen(false)}
      />
      <HealthAlertModal
        isOpen={isHealthAlertModalOpen}
        onClose={() => setIsHealthAlertModalOpen(false)}
      />
      <EventDetailModal
        isOpen={isEventDetailModalOpen}
        onClose={() => setIsEventDetailModalOpen(false)}
      />

      {/* New Summary Modal */}
      <StudentSummaryModal 
        isOpen={isStudentSummaryModalOpen}
        onClose={() => setIsStudentSummaryModalOpen(false)}
        student={selectedSummaryStudent}
      />
    </div>
  );
};

export default App;