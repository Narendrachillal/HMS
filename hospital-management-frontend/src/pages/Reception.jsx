import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import PatientForm from '../components/reception/PatientForm';
import PatientList from '../components/reception/PatientList';
import AppointmentForm from '../components/reception/AppointmentForm';
import BillingForm from '../components/reception/BillingForm';
import { Users, UserPlus, Calendar, DollarSign } from 'lucide-react';

const Reception = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('patients');

  const tabs = [
    { id: 'patients', name: 'Patients', icon: Users },
    { id: 'register', name: 'Register Patient', icon: UserPlus },
    { id: 'appointments', name: 'Appointments', icon: Calendar },
    { id: 'billing', name: 'Billing', icon: DollarSign },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'patients':
        return <PatientList />;
      case 'register':
        return <PatientForm />;
      case 'appointments':
        return <AppointmentForm />;
      case 'billing':
        return <BillingForm />;
      default:
        return <PatientList />;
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
              <h1 className="text-2xl font-bold text-gray-900">Reception</h1>
              <p className="text-gray-600 mt-2">
                Manage patient registrations, appointments, and billing
              </p>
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

export default Reception;