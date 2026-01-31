import { useState } from 'react';
import { LayoutDashboard, Wrench, Calendar, ClipboardList } from 'lucide-react';
import Dashboard from './components/Dashboard';
import EquipmentList from './components/EquipmentList';
import MaintenanceList from './components/MaintenanceList';
import WorkOrderList from './components/WorkOrderList';

type Tab = 'dashboard' | 'equipment' | 'maintenance' | 'workorders';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const tabs = [
    { id: 'dashboard' as Tab, name: 'Dashboard', icon: LayoutDashboard },
    { id: 'equipment' as Tab, name: 'Equipment', icon: Wrench },
    { id: 'maintenance' as Tab, name: 'Maintenance', icon: Calendar },
    { id: 'workorders' as Tab, name: 'Work Orders', icon: ClipboardList },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 rounded-lg p-2">
                <Wrench className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Iron Lady</h1>
                <p className="text-xs text-gray-500">Equipment Management System</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-white rounded-lg shadow-md mb-6">
          <nav className="flex space-x-1 p-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="transition-all duration-300">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'equipment' && <EquipmentList />}
          {activeTab === 'maintenance' && <MaintenanceList />}
          {activeTab === 'workorders' && <WorkOrderList />}
        </div>
      </div>
    </div>
  );
}

export default App;
