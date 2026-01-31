export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      equipment: {
        Row: {
          id: string
          name: string
          category: string
          serial_number: string | null
          purchase_date: string | null
          purchase_cost: number
          location: string | null
          status: 'operational' | 'maintenance' | 'repair' | 'retired'
          manufacturer: string | null
          model: string | null
          warranty_expiry: string | null
          last_maintenance_date: string | null
          next_maintenance_date: string | null
          maintenance_frequency_days: number
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          category: string
          serial_number?: string | null
          purchase_date?: string | null
          purchase_cost?: number
          location?: string | null
          status?: 'operational' | 'maintenance' | 'repair' | 'retired'
          manufacturer?: string | null
          model?: string | null
          warranty_expiry?: string | null
          last_maintenance_date?: string | null
          next_maintenance_date?: string | null
          maintenance_frequency_days?: number
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          category?: string
          serial_number?: string | null
          purchase_date?: string | null
          purchase_cost?: number
          location?: string | null
          status?: 'operational' | 'maintenance' | 'repair' | 'retired'
          manufacturer?: string | null
          model?: string | null
          warranty_expiry?: string | null
          last_maintenance_date?: string | null
          next_maintenance_date?: string | null
          maintenance_frequency_days?: number
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      maintenance_records: {
        Row: {
          id: string
          equipment_id: string
          maintenance_type: 'preventive' | 'corrective' | 'inspection' | 'calibration'
          description: string
          performed_date: string
          performed_by: string
          cost: number
          parts_replaced: string | null
          hours_spent: number
          next_maintenance_due: string | null
          status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          equipment_id: string
          maintenance_type: 'preventive' | 'corrective' | 'inspection' | 'calibration'
          description: string
          performed_date?: string
          performed_by: string
          cost?: number
          parts_replaced?: string | null
          hours_spent?: number
          next_maintenance_due?: string | null
          status?: 'scheduled' | 'in-progress' | 'completed' | 'cancelled'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          equipment_id?: string
          maintenance_type?: 'preventive' | 'corrective' | 'inspection' | 'calibration'
          description?: string
          performed_date?: string
          performed_by?: string
          cost?: number
          parts_replaced?: string | null
          hours_spent?: number
          next_maintenance_due?: string | null
          status?: 'scheduled' | 'in-progress' | 'completed' | 'cancelled'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      work_orders: {
        Row: {
          id: string
          equipment_id: string
          title: string
          description: string
          priority: 'low' | 'medium' | 'high' | 'critical'
          status: 'open' | 'in-progress' | 'completed' | 'cancelled'
          reported_by: string
          assigned_to: string | null
          reported_date: string
          started_date: string | null
          completed_date: string | null
          estimated_cost: number
          actual_cost: number
          resolution_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          equipment_id: string
          title: string
          description: string
          priority?: 'low' | 'medium' | 'high' | 'critical'
          status?: 'open' | 'in-progress' | 'completed' | 'cancelled'
          reported_by: string
          assigned_to?: string | null
          reported_date?: string
          started_date?: string | null
          completed_date?: string | null
          estimated_cost?: number
          actual_cost?: number
          resolution_notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          equipment_id?: string
          title?: string
          description?: string
          priority?: 'low' | 'medium' | 'high' | 'critical'
          status?: 'open' | 'in-progress' | 'completed' | 'cancelled'
          reported_by?: string
          assigned_to?: string | null
          reported_date?: string
          started_date?: string | null
          completed_date?: string | null
          estimated_cost?: number
          actual_cost?: number
          resolution_notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
