import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { format } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';
import {
  Users,
  Package,
  Truck,
  Grid,
  BarChart3,
  LogOut,
  Menu,
  X,
  Clock
} from 'lucide-react';

const menuItems = [
  { icon: Users, label: 'Employees', path: '/employees' },
  { icon: Package, label: 'Products', path: '/products' },
  { icon: Truck, label: 'Suppliers', path: '/suppliers' },
  { icon: Grid, label: 'Categories', path: '/categories' },
  { icon: BarChart3, label: 'Sales', path: '/sales' },
];

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { signOut, session } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const userEmail = session?.user?.email;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 rounded-md text-gray-600 hover:text-gray-900 focus:outline-none"
              >
                {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
            <div className="flex items-center space-x-4">
              {userEmail && (
                <span className="text-gray-600">{userEmail}</span>
              )}
              <div className="flex items-center text-gray-600">
                <Clock className="h-5 w-5 mr-2" />
                {format(currentTime, 'HH:mm:ss')}
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center px-3 py-2 rounded text-red-600 hover:text-red-800"
              >
                <LogOut className="h-5 w-5 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        <aside
          className={`${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } transform fixed lg:relative lg:translate-x-0 z-20 w-64 min-h-screen bg-white shadow-lg transition-transform duration-300 ease-in-out`}
        >
          <nav className="mt-8">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center w-full px-6 py-3 text-gray-600 hover:bg-gray-100 hover:text-blue-600 ${
                    location.pathname === item.path ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-6 lg:ml-64">
          <Outlet />
        </main>
      </div>
    </div>
  );
}