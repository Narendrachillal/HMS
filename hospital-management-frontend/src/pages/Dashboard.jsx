import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import { 
  Users, 
  UserCheck, 
  Stethoscope, 
  FileText, 
  DollarSign,
  Calendar,
  Activity
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayAppointments: 0,
    pendingReports: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    // Simulate API call to fetch dashboard stats
    const fetchDashboardStats = async () => {
      // In a real app, you would make API calls based on user role
      setTimeout(() => {
        setStats({
          totalPatients: 1247,
          todayAppointments: 23,
          pendingReports: 8,
          totalRevenue: 1254300,
        });
      }, 1000);
    };

    fetchDashboardStats();
  }, []);

  const getRoleBasedStats = () => {
    const baseStats = [
      {
        name: 'Total Patients',
        value: stats.totalPatients,
        icon: Users,
        color: 'bg-blue-500',
      },
      {
        name: "Today's Appointments",
        value: stats.todayAppointments,
        icon: Calendar,
        color: 'bg-green-500',
      },
    ];

    if (user?.role === 'doctor' || user?.role === 'admin') {
      baseStats.push({
        name: 'Pending Reports',
        value: stats.pendingReports,
        icon: FileText,
        color: 'bg-yellow-500',
      });
    }

    if (user?.role === 'admin' || user?.role === 'receptionist') {
      baseStats.push({
        name: 'Total Revenue',
        value: `₹${stats.totalRevenue.toLocaleString()}`,
        icon: DollarSign,
        color: 'bg-purple-500',
      });
    }

    return baseStats;
  };

  const getWelcomeMessage = () => {
    const roleMessages = {
      admin: 'Manage the entire hospital system',
      doctor: 'View your patients and treatments',
      receptionist: 'Handle patient registrations and appointments',
      lab_staff: 'Manage lab reports and test results',
    };

    return roleMessages[user?.role] || 'Welcome to Hospital Management System';
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-gray-600 mt-2">
                {getWelcomeMessage()}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {getRoleBasedStats().map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.name}
                    className="bg-white overflow-hidden shadow rounded-lg"
                  >
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className={`${stat.color} rounded-md p-3`}>
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">
                              {stat.name}
                            </dt>
                            <dd className="text-lg font-semibold text-gray-900">
                              {stat.value}
                            </dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recent Activity & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <div className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900">
                    Recent Activity
                  </h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {[
                      { action: 'New patient registered', time: '2 mins ago' },
                      { action: 'Lab report completed', time: '15 mins ago' },
                      { action: 'Appointment scheduled', time: '1 hour ago' },
                      { action: 'Payment received', time: '2 hours ago' },
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center">
                        <Activity className="h-4 w-4 text-green-500 mr-3" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {activity.action}
                          </p>
                          <p className="text-xs text-gray-500">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900">
                    Quick Actions
                  </h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    {(user?.role === 'admin' || user?.role === 'receptionist') && (
                      <button
                        onClick={() => window.location.href = '/reception'}
                        className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
                      >
                        <UserCheck className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                        <span className="text-sm font-medium text-gray-900">
                          Register Patient
                        </span>
                      </button>
                    )}
                    
                    {(user?.role === 'admin' || user?.role === 'doctor') && (
                      <button
                        onClick={() => window.location.href = '/doctor'}
                        className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
                      >
                        <Stethoscope className="h-6 w-6 text-green-500 mx-auto mb-2" />
                        <span className="text-sm font-medium text-gray-900">
                          View Patients
                        </span>
                      </button>
                    )}

                    {(user?.role === 'admin' || user?.role === 'lab_staff') && (
                      <button
                        onClick={() => window.location.href = '/lab'}
                        className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
                      >
                        <FileText className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
                        <span className="text-sm font-medium text-gray-900">
                          Upload Report
                        </span>
                      </button>
                    )}

                    {user?.role === 'admin' && (
                      <button
                        onClick={() => window.location.href = '/admin'}
                        className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
                      >
                        <Users className="h-6 w-6 text-purple-500 mx-auto mb-2" />
                        <span className="text-sm font-medium text-gray-900">
                          Manage Users
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;