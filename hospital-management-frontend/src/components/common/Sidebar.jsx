import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Stethoscope,
  FileText,
  Settings,
  DollarSign,
  TestTube,
  Hospital
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      roles: ['admin', 'doctor', 'receptionist', 'lab_staff'],
    },
    {
      name: 'Reception',
      href: '/reception',
      icon: UserCheck,
      roles: ['admin', 'receptionist'],
    },
    {
      name: 'Doctor',
      href: '/doctor',
      icon: Stethoscope,
      roles: ['admin', 'doctor'],
    },
    {
      name: 'Lab',
      href: '/lab',
      icon: TestTube,
      roles: ['admin', 'lab_staff'],
    },
    {
      name: 'Admin',
      href: '/admin',
      icon: Settings,
      roles: ['admin'],
    },
  ];

  const isActive = (href) => {
    return location.pathname === href;
  };

  const filteredNavigation = navigation.filter(item =>
    item.roles.includes(user?.role)
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-20 md:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 transition duration-300 ease-in-out md:static md:inset-0`}
      >
        <div className="flex items-center justify-center h-16 bg-primary-600 text-white">
          <Hospital className="h-8 w-8" />
          <span className="ml-2 text-xl font-semibold">Hospital HMS</span>
        </div>

        <nav className="mt-8 px-4">
          <div className="space-y-2">
            {filteredNavigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.href)}
                  className={`group flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? 'bg-primary-100 text-primary-700 border-r-2 border-primary-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon
                    className={`mr-3 h-5 w-5 ${
                      active ? 'text-primary-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* User info at bottom */}
          <div className="absolute bottom-4 left-4 right-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-900">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">
              {user?.role?.replace('_', ' ')}
            </p>
            {user?.specialization && (
              <p className="text-xs text-gray-500">{user.specialization}</p>
            )}
          </div>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;