import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Plus, Edit, Trash2 } from 'lucide-react';
import WorkOrderForm from './WorkOrderForm';
import type { Database } from '../lib/database.types';

type WorkOrder = Database['public']['Tables']['work_orders']['Row'];
type Equipment = Database['public']['Tables']['equipment']['Row'];

interface WorkOrderWithEquipment extends WorkOrder {
  equipment?: Equipment;
}

export default function WorkOrderList() {
  const [workOrders, setWorkOrders] = useState<WorkOrderWithEquipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingWorkOrder, setEditingWorkOrder] = useState<WorkOrder | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');

  useEffect(() => {
    loadWorkOrders();
  }, []);

  const loadWorkOrders = async () => {
    try {
      const { data: workOrderData, error: workOrderError } = await supabase
        .from('work_orders')
        .select('*')
        .order('reported_date', { ascending: false });

      if (workOrderError) throw workOrderError;

      const { data: equipmentData, error: equipmentError } = await supabase
        .from('equipment')
        .select('*');

      if (equipmentError) throw equipmentError;

      const workOrdersWithEquipment = workOrderData?.map((wo) => ({
        ...wo,
        equipment: equipmentData?.find((eq) => eq.id === wo.equipment_id),
      })) || [];

      setWorkOrders(workOrdersWithEquipment);
    } catch (error) {
      console.error('Error loading work orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this work order?')) return;

    try {
      const { error } = await supabase.from('work_orders').delete().eq('id', id);
      if (error) throw error;
      loadWorkOrders();
    } catch (error) {
      console.error('Error deleting work order:', error);
      alert('Failed to delete work order');
    }
  };

  const handleEdit = (workOrder: WorkOrder) => {
    setEditingWorkOrder(workOrder);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingWorkOrder(null);
    loadWorkOrders();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-yellow-100 text-yellow-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredWorkOrders = workOrders.filter((wo) => {
    if (filterStatus !== 'all' && wo.status !== filterStatus) return false;
    if (filterPriority !== 'all' && wo.priority !== filterPriority) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Work Orders</h2>
        <div className="flex gap-4 w-full sm:w-auto">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Priority</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            New Work Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredWorkOrders.map((wo) => (
          <div
            key={wo.id}
            className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 ${
              wo.priority === 'critical' ? 'border-red-500' : wo.priority === 'high' ? 'border-orange-500' : 'border-gray-300'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-800">{wo.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(wo.priority)}`}>
                    {wo.priority}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(wo.status)}`}>
                    {wo.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">Equipment: {wo.equipment?.name}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(wo)}
                  className="text-blue-600 hover:text-blue-900"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleDelete(wo.id)}
                  className="text-red-600 hover:text-red-900"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{wo.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Reported By</p>
                <p className="font-medium text-gray-800">{wo.reported_by}</p>
              </div>
              <div>
                <p className="text-gray-500">Assigned To</p>
                <p className="font-medium text-gray-800">{wo.assigned_to || 'Unassigned'}</p>
              </div>
              <div>
                <p className="text-gray-500">Reported Date</p>
                <p className="font-medium text-gray-800">{new Date(wo.reported_date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-gray-500">Estimated Cost</p>
                <p className="font-medium text-gray-800">${wo.estimated_cost.toFixed(2)}</p>
              </div>
            </div>

            {wo.resolution_notes && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500">Resolution Notes</p>
                <p className="text-sm text-gray-700 mt-1">{wo.resolution_notes}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredWorkOrders.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <p className="text-gray-500">No work orders found</p>
        </div>
      )}

      {showForm && <WorkOrderForm workOrder={editingWorkOrder} onClose={handleFormClose} />}
    </div>
  );
}
