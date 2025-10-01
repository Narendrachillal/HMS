import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
// import Header from '../components/common/Header';
// import Sidebar from '../components/common/Sidebar';
// import DoctorDashboard from '../components/doctor/DoctorDashboard';
// import PatientList from '../components/doctor/PatientList';
// import TreatmentForm from '../components/doctor/TreatmentForm';
// import LabReports from '../components/doctor/LabReports';
import { LayoutDashboard, Users, Stethoscope, FileText } from 'lucide-react';
import DoctorDashboard from '../components/doctor/DoctorDashboard';
import PatientList from '../components/doctor/PatientList';
import TreatmentForm from '../components/doctor/TreatmentForm';
import LabReports from '../components/admin/LabReports';

const Doctor = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedPatient, setSelectedPatient] = useState(null);

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', name: 'My Patients', icon: Users },
    { id: 'treatment', name: 'Treatment', icon: Stethoscope },
    { id: 'reports', name: 'Lab Reports', icon: FileText },
  ];

  useEffect(() => {
    // Reset selected patient when changing tabs
    if (activeTab !== 'treatment') {
      setSelectedPatient(null);
    }
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DoctorDashboard />;
      case 'patients':
        return <PatientList onSelectPatient={setSelectedPatient} />;
      case 'treatment':
        return (
          <TreatmentForm 
            patient={selectedPatient} 
            onPatientSelect={setSelectedPatient}
          />
        );
      case 'reports':
        return <LabReports />;
      default:
        return <DoctorDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="px-4 sm:px-0 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Doctor Portal</h1>
                  <p className="text-gray-600 mt-2">
                    {user?.specialization} • Manage patient treatments and records
                  </p>
                </div>
                {selectedPatient && activeTab === 'treatment' && (
                  <div className="bg-blue-50 px-4 py-2 rounded-lg">
                    <p className="text-sm font-medium text-blue-900">
                      Treating: {selectedPatient.name}
                    </p>
                    <p className="text-xs text-blue-700">
                      Patient ID: {selectedPatient.patientId}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="px-4 sm:px-0">
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`${
                          activeTab === tab.id
                            ? 'border-primary-500 text-primary-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
                      >
                        <Icon className="h-5 w-5 mr-2" />
                        {tab.name}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Content */}
            <div className="px-4 sm:px-0 mt-6">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Doctor;