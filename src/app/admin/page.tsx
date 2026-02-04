'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  Award, 
  Users, 
  Settings, 
  Menu, 
  X,
  Plus,
  Edit,
  Trash2,
  Save,
  Eye,
  EyeOff,
  LogOut
} from 'lucide-react';
import SectionsManager from './sections/page';
import ProjectsManager from './projects/page';
import SkillsManager from './skills/page';
import ExperienceManager from './experience/page';
import MessagesManager from './messages/page';

export default function AdminDashboard() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verify authentication on component mount
    const verifyAuth = async () => {
      try {
        const response = await fetch('/api/admin/auth/verify', {
          method: 'GET',
          credentials: 'include'
        });
        
        if (!response.ok) {
          router.push('/admin/login');
          return;
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Auth verification failed:', error);
        router.push('/admin/login');
      }
    };

    verifyAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin/login');
    } catch (error) {
      console.error('Logout failed:', error);
      // Still redirect even if logout fails
      router.push('/admin/login');
    }
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'sections', label: 'Portfolio Sections', icon: FileText },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'skills', label: 'Skills', icon: Award },
    { id: 'experience', label: 'Experience', icon: Users },
    { id: 'messages', label: 'Contact Messages', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'logout', label: 'Logout', icon: LogOut },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardContent />;
      case 'sections':
        return <SectionsContent />;
      case 'projects':
        return <ProjectsContent />;
      case 'skills':
        return <SkillsContent />;
      case 'experience':
        return <ExperienceContent />;
      case 'messages':
        return <MessagesContent />;
      case 'settings':
        return <SettingsContent />;
      case 'logout':
        handleLogout();
        return <div>Logging out...</div>;
      default:
        return <DashboardContent />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white dark:bg-slate-800 shadow-lg transition-all duration-300`}>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <h1 className={`text-xl font-bold text-gray-900 dark:text-white ${!sidebarOpen && 'hidden'}`}>
              Admin Panel
            </h1>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <nav className="mt-6">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors ${
                activeTab === item.id ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-600' : ''
              }`}
            >
              <item.icon className="text-gray-600 dark:text-gray-400" size={20} />
              {sidebarOpen && (
                <span className="ml-3 text-gray-700 dark:text-gray-300">{item.label}</span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white dark:bg-slate-800 shadow-sm">
          <div className="px-6 py-4">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {sidebarItems.find(item => item.id === activeTab)?.label}
            </h2>
          </div>
        </header>

        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

function DashboardContent() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Total Projects</h3>
        <p className="text-3xl font-bold text-blue-600">12</p>
      </div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Total Skills</h3>
        <p className="text-3xl font-bold text-green-600">20</p>
      </div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Messages</h3>
        <p className="text-3xl font-bold text-purple-600">8</p>
      </div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Experience</h3>
        <p className="text-3xl font-bold text-orange-600">3</p>
      </div>
    </div>
  );
}

function SectionsContent() {
  return <SectionsManager />;
}

function ProjectsContent() {
  return <ProjectsManager />;
}

function SkillsContent() {
  return <SkillsManager />;
}

function MessagesContent() {
  return <MessagesManager />;
}

function ExperienceContent() {
  return <ExperienceManager />;
}

function SettingsContent() {
  const [showPassword, setShowPassword] = useState(false);
  
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Admin Settings</h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Admin Username
          </label>
          <input
            type="text"
            defaultValue="admin"
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              defaultValue="admin123"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>
        
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center">
          <Save size={20} className="mr-2" />
          Save Settings
        </button>
      </div>
    </div>
  );
}
