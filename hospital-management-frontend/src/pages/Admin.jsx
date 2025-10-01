import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";
import AdminDashboard from "../components/admin/AdminDashboard";
import UserManagement from "../components/admin/UserManagement";
import Reports from "../components/admin/Reports";
// import SystemSettings from "../components/admin/SystemSettings";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  Database,
  Activity,
} from "lucide-react";

const Admin = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [systemStats, setSystemStats] = useState({
    totalUsers: 0,
    totalPatients: 0,
    totalAppointments: 0,
    storageUsed: "0 GB",
    systemUptime: "99.9%",
  });

  const tabs = [
    { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
    { id: "users", name: "User Management", icon: Users },
    { id: "reports", name: "Reports & Analytics", icon: BarChart3 },
    { id: "system", name: "System Settings", icon: Settings },
    { id: "database", name: "Database", icon: Database },
    { id: "activity", name: "Activity Log", icon: Activity },
  ];

  useEffect(() => {
    // Fetch system statistics
    fetchSystemStats();
  }, []);

  const fetchSystemStats = async () => {
    // Simulate API call to fetch system statistics
    setTimeout(() => {
      setSystemStats({
        totalUsers: 24,
        totalPatients: 1247,
        totalAppointments: 89,
        storageUsed: "2.4 GB",
        systemUptime: "99.9%",
      });
    }, 1000);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <AdminDashboard />;
      case "users":
        return <UserManagement />;
      case "reports":
        return <Reports />;
      case "system":
        return <SystemSettings />;
      case "database":
        return <DatabaseManagement />;
      case "activity":
        return <ActivityLog />;
      default:
        return <AdminDashboard />;
    }
  };

  // Database Management Component
  const DatabaseManagement = () => (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">
          Database Management
        </h3>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">
                Backup & Restore
              </h4>
              <div className="space-y-4">
                <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <p className="font-medium text-gray-900">Create Backup</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Create a full database backup
                  </p>
                </button>
                <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <p className="font-medium text-gray-900">Restore Backup</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Restore from previous backup
                  </p>
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">
                Maintenance
              </h4>
              <div className="space-y-4">
                <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <p className="font-medium text-gray-900">Optimize Database</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Optimize database performance
                  </p>
                </button>
                <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <p className="font-medium text-gray-900">Clean Cache</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Clear system cache
                  </p>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">
                Database Information
              </h4>
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-700">Database Size</span>
                  <span className="text-sm font-medium text-gray-900">
                    156 MB
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-700">Collections</span>
                  <span className="text-sm font-medium text-gray-900">8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-700">Last Backup</span>
                  <span className="text-sm font-medium text-gray-900">
                    2 hours ago
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-700">Backup Size</span>
                  <span className="text-sm font-medium text-gray-900">
                    142 MB
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">
                Quick Stats
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-3 rounded-lg text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    {systemStats.totalUsers}
                  </p>
                  <p className="text-xs text-blue-700">Users</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg text-center">
                  <p className="text-2xl font-bold text-green-600">
                    {systemStats.totalPatients}
                  </p>
                  <p className="text-xs text-green-700">Patients</p>
                </div>
                <div className="bg-yellow-50 p-3 rounded-lg text-center">
                  <p className="text-2xl font-bold text-yellow-600">
                    {systemStats.totalAppointments}
                  </p>
                  <p className="text-xs text-yellow-700">Appointments</p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg text-center">
                  <p className="text-2xl font-bold text-purple-600">
                    {systemStats.storageUsed}
                  </p>
                  <p className="text-xs text-purple-700">Storage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Activity Log Component
  const ActivityLog = () => (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">
          System Activity Log
        </h3>
      </div>
      <div className="p-6">
        <div className="flex space-x-4 mb-6">
          <select className="border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500">
            <option>All Activities</option>
            <option>User Management</option>
            <option>Patient Records</option>
            <option>System Changes</option>
            <option>Security Events</option>
          </select>
          <input
            type="date"
            className="border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
          <button className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">
            Filter
          </button>
        </div>

        <div className="space-y-4">
          {[
            {
              id: 1,
              action: "User created",
              description: "New doctor account created: Dr. Sarah Wilson",
              user: "Admin User",
              timestamp: new Date("2024-01-15T10:30:00"),
              type: "user_management",
            },
            {
              id: 2,
              action: "Patient record updated",
              description: "Updated medical history for John Doe",
              user: "Dr. Smith",
              timestamp: new Date("2024-01-15T09:15:00"),
              type: "patient_records",
            },
            {
              id: 3,
              action: "System backup",
              description: "Automatic system backup completed",
              user: "System",
              timestamp: new Date("2024-01-15T02:00:00"),
              type: "system_changes",
            },
            {
              id: 4,
              action: "Failed login attempt",
              description:
                "Multiple failed login attempts from IP: 192.168.1.100",
              user: "Security System",
              timestamp: new Date("2024-01-14T23:45:00"),
              type: "security_events",
            },
            {
              id: 5,
              action: "Lab report uploaded",
              description: "New lab report uploaded for patient Jane Smith",
              user: "Lab Staff",
              timestamp: new Date("2024-01-14T16:20:00"),
              type: "patient_records",
            },
          ].map((log) => (
            <div
              key={log.id}
              className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg"
            >
              <div
                className={`flex-shrink-0 w-3 h-3 rounded-full mt-2 ${
                  log.type === "security_events"
                    ? "bg-red-500"
                    : log.type === "user_management"
                    ? "bg-blue-500"
                    : log.type === "system_changes"
                    ? "bg-yellow-500"
                    : "bg-green-500"
                }`}
              ></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900">
                    {log.action}
                  </p>
                  <p className="text-sm text-gray-500">
                    {log.timestamp.toLocaleDateString()}{" "}
                    {log.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                <p className="text-sm text-gray-600 mt-1">{log.description}</p>
                <div className="flex items-center mt-2">
                  <span className="text-xs text-gray-500">By: {log.user}</span>
                  <span
                    className={`ml-3 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      log.type === "security_events"
                        ? "bg-red-100 text-red-800"
                        : log.type === "user_management"
                        ? "bg-blue-100 text-blue-800"
                        : log.type === "system_changes"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {log.type.replace("_", " ")}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between items-center">
          <span className="text-sm text-gray-700">
            Showing 5 of 1,247 activities
          </span>
          <div className="flex space-x-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm">
              Previous
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm bg-primary-600 text-white">
              1
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm">
              3
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );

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
                  <h1 className="text-2xl font-bold text-gray-900">
                    Administration
                  </h1>
                  <p className="text-gray-600 mt-2">
                    System administration, user management, and analytics
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      System Status
                    </p>
                    <p className="text-sm text-green-600">
                      All Systems Operational
                    </p>
                  </div>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* System Overview Cards */}
            <div className="px-4 sm:px-0 mb-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg shadow border">
                  <p className="text-sm text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {systemStats.totalUsers}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border">
                  <p className="text-sm text-gray-600">Total Patients</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {systemStats.totalPatients}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border">
                  <p className="text-sm text-gray-600">Storage Used</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {systemStats.storageUsed}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border">
                  <p className="text-sm text-gray-600">System Uptime</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {systemStats.systemUptime}
                  </p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="px-4 sm:px-0">
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8 overflow-x-auto">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`${
                          activeTab === tab.id
                            ? "border-primary-500 text-primary-600"
                            : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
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
            <div className="px-4 sm:px-0 mt-6">{renderContent()}</div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;
