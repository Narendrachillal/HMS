import React, { useState, useEffect } from 'react';
import { labAPI } from '../../services/lab';
import { FileText, Upload, Clock, CheckCircle } from 'lucide-react';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner';

const LabDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Simulate API call
      setTimeout(() => {
        setDashboardData({
          pendingReports: 5,
          completedToday: 12,
          totalThisMonth: 87,
          recentReports: [
            { testName: 'Blood Test', patient: 'John Doe', status: 'completed', date: new Date() },
            { testName: 'Urine Analysis', patient: 'Jane Smith', status: 'pending', date: new Date() },
            { testName: 'X-Ray Chest', patient: 'Mike Johnson', status: 'completed', date: new Date() },
          ]
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Failed to fetch dashboard data');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const stats = [
    {
      name: 'Pending Reports',
      value: dashboardData?.pendingReports || 0,
      icon: FileText,
      color: 'bg-yellow-500',
    },
    {
      name: 'Completed Today',
      value: dashboardData?.completedToday || 0,
      icon: CheckCircle,
      color: 'bg-green-500',
    },
    {
      name: 'Total This Month',
      value: dashboardData?.totalThisMonth || 0,
      icon: FileText,
      color: 'bg-blue-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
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

      {/* Recent Reports */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Recent Reports</h3>
        </div>
        <div className="p-6">
          {dashboardData?.recentReports?.length > 0 ? (
            <div className="space-y-4">
              {dashboardData.recentReports.map((report, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        report.status === 'completed' ? 'bg-green-100' : 'bg-yellow-100'
                      }`}>
                        <FileText className={`h-5 w-5 ${
                          report.status === 'completed' ? 'text-green-600' : 'text-yellow-600'
                        }`} />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {report.testName}
                      </p>
                      <p className="text-sm text-gray-500">
                        Patient: {report.patient}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      report.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {report.status === 'completed' ? (
                        <CheckCircle className="h-3 w-3 mr-1" />
                      ) : (
                        <Clock className="h-3 w-3 mr-1" />
                      )}
                      {report.status}
                    </span>
                    <p className="text-sm text-gray-500 mt-1">
                      {formatDate(report.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No recent reports</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => window.location.href = '/lab?tab=upload'}
                className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
              >
                <Upload className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                <span className="text-sm font-medium text-gray-900">
                  Upload Report
                </span>
              </button>
              <button 
                onClick={() => window.location.href = '/lab?tab=reports'}
                className="p-4 border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition-colors"
              >
                <FileText className="h-6 w-6 text-green-500 mx-auto mb-2" />
                <span className="text-sm font-medium text-gray-900">
                  View Reports
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Pending Tasks</h3>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {[
                { task: 'Process blood samples', priority: 'high' },
                { task: 'Review pending reports', priority: 'medium' },
                { task: 'Update lab inventory', priority: 'low' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`h-2 w-2 rounded-full mr-3 ${
                      item.priority === 'high' ? 'bg-red-500' :
                      item.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    <span className="text-sm text-gray-900">{item.task}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    item.priority === 'high' ? 'bg-red-100 text-red-800' :
                    item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {item.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabDashboard;