import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { AlertCircle, Calendar, Wrench, CheckCircle, TrendingUp } from 'lucide-react';

interface DashboardStats {
  totalEquipment: number;
  operationalEquipment: number;
  maintenanceNeeded: number;
  openWorkOrders: number;
  upcomingMaintenance: number;
  criticalWorkOrders: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalEquipment: 0,
    operationalEquipment: 0,
    maintenanceNeeded: 0,
    openWorkOrders: 0,
    upcomingMaintenance: 0,
    criticalWorkOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [equipmentRes, workOrdersRes] = await Promise.all([
        supabase.from('equipment').select('*'),
        supabase.from('work_orders').select('*'),
      ]);

      const equipment = equipmentRes.data || [];
      const workOrders = workOrdersRes.data || [];

      const now = new Date();
      const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

      const upcomingMaintenance = equipment.filter((eq) => {
        if (!eq.next_maintenance_date) return false;
        const maintenanceDate = new Date(eq.next_maintenance_date);
        return maintenanceDate <= thirtyDaysFromNow && maintenanceDate >= now;
      }).length;

      setStats({
        totalEquipment: equipment.length,
        operationalEquipment: equipment.filter((e) => e.status === 'operational').length,
        maintenanceNeeded: equipment.filter((e) => e.status === 'maintenance' || e.status === 'repair').length,
        openWorkOrders: workOrders.filter((w) => w.status === 'open' || w.status === 'in-progress').length,
        upcomingMaintenance,
        criticalWorkOrders: workOrders.filter((w) => w.priority === 'critical' && w.status !== 'completed').length,
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Equipment',
      value: stats.totalEquipment,
      icon: Wrench,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
    },
    {
      title: 'Operational',
      value: stats.operationalEquipment,
      icon: CheckCircle,
      color: 'bg-green-500',
      textColor: 'text-green-600',
    },
    {
      title: 'Needs Attention',
      value: stats.maintenanceNeeded,
      icon: AlertCircle,
      color: 'bg-orange-500',
      textColor: 'text-orange-600',
    },
    {
      title: 'Open Work Orders',
      value: stats.openWorkOrders,
      icon: TrendingUp,
      color: 'bg-gray-500',
      textColor: 'text-gray-600',
    },
    {
      title: 'Upcoming Maintenance',
      value: stats.upcomingMaintenance,
      icon: Calendar,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600',
    },
    {
      title: 'Critical Work Orders',
      value: stats.criticalWorkOrders,
      icon: AlertCircle,
      color: 'bg-red-500',
      textColor: 'text-red-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className={`text-3xl font-bold mt-2 ${stat.textColor}`}>{stat.value}</p>
                </div>
                <div className={`${stat.color} rounded-full p-3`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {(stats.criticalWorkOrders > 0 || stats.upcomingMaintenance > 0) && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Automated Alerts</h3>
          <div className="space-y-3">
            {stats.criticalWorkOrders > 0 && (
              <div className="flex items-start space-x-3 p-4 bg-red-50 rounded-lg border border-red-200">
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                <div>
                  <p className="font-medium text-red-900">Critical Work Orders</p>
                  <p className="text-sm text-red-700">
                    {stats.criticalWorkOrders} critical work order{stats.criticalWorkOrders > 1 ? 's' : ''} require
                    immediate attention
                  </p>
                </div>
              </div>
            )}
            {stats.upcomingMaintenance > 0 && (
              <div className="flex items-start space-x-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <Calendar className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="font-medium text-yellow-900">Maintenance Due Soon</p>
                  <p className="text-sm text-yellow-700">
                    {stats.upcomingMaintenance} equipment item{stats.upcomingMaintenance > 1 ? 's' : ''} scheduled for
                    maintenance within 30 days
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
