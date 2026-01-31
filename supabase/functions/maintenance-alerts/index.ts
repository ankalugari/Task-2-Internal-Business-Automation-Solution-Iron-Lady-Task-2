import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface MaintenanceAlert {
  equipmentId: string;
  equipmentName: string;
  alertType: 'overdue' | 'due_soon' | 'critical_workorder';
  message: string;
  daysUntilDue?: number;
  nextMaintenanceDate?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const alerts: MaintenanceAlert[] = [];
    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const { data: equipment, error: equipmentError } = await supabase
      .from("equipment")
      .select("*")
      .neq("status", "retired");

    if (equipmentError) throw equipmentError;

    for (const eq of equipment || []) {
      if (eq.next_maintenance_date) {
        const maintenanceDate = new Date(eq.next_maintenance_date);
        const daysUntilDue = Math.floor((maintenanceDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

        if (maintenanceDate < now) {
          alerts.push({
            equipmentId: eq.id,
            equipmentName: eq.name,
            alertType: 'overdue',
            message: `Maintenance is overdue by ${Math.abs(daysUntilDue)} days`,
            daysUntilDue,
            nextMaintenanceDate: eq.next_maintenance_date,
          });
        } else if (maintenanceDate <= thirtyDaysFromNow) {
          alerts.push({
            equipmentId: eq.id,
            equipmentName: eq.name,
            alertType: 'due_soon',
            message: `Maintenance due in ${daysUntilDue} days`,
            daysUntilDue,
            nextMaintenanceDate: eq.next_maintenance_date,
          });
        }
      }
    }

    const { data: criticalWorkOrders, error: workOrderError } = await supabase
      .from("work_orders")
      .select("*, equipment(*)")
      .eq("priority", "critical")
      .in("status", ["open", "in-progress"]);

    if (workOrderError) throw workOrderError;

    for (const wo of criticalWorkOrders || []) {
      alerts.push({
        equipmentId: wo.equipment_id,
        equipmentName: wo.equipment?.name || "Unknown",
        alertType: 'critical_workorder',
        message: `Critical work order: ${wo.title}`,
      });
    }

    const predictions = {
      totalAlerts: alerts.length,
      overdueCount: alerts.filter(a => a.alertType === 'overdue').length,
      dueSoonCount: alerts.filter(a => a.alertType === 'due_soon').length,
      criticalWorkOrderCount: alerts.filter(a => a.alertType === 'critical_workorder').length,
      predictedMaintenanceCost: calculatePredictedCost(alerts, equipment || []),
      recommendation: generateRecommendation(alerts),
    };

    return new Response(
      JSON.stringify({
        success: true,
        alerts,
        predictions,
        timestamp: now.toISOString(),
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error generating maintenance alerts:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});

function calculatePredictedCost(alerts: MaintenanceAlert[], equipment: any[]): number {
  let totalCost = 0;

  for (const alert of alerts) {
    const eq = equipment.find(e => e.id === alert.equipmentId);
    if (!eq) continue;

    if (alert.alertType === 'overdue') {
      totalCost += 500;
    } else if (alert.alertType === 'due_soon') {
      totalCost += 200;
    } else if (alert.alertType === 'critical_workorder') {
      totalCost += 1000;
    }
  }

  return totalCost;
}

function generateRecommendation(alerts: MaintenanceAlert[]): string {
  const overdueCount = alerts.filter(a => a.alertType === 'overdue').length;
  const criticalCount = alerts.filter(a => a.alertType === 'critical_workorder').length;

  if (criticalCount > 0) {
    return `Immediate action required: ${criticalCount} critical work order${criticalCount > 1 ? 's' : ''} need attention`;
  } else if (overdueCount > 0) {
    return `Schedule maintenance immediately for ${overdueCount} equipment item${overdueCount > 1 ? 's' : ''} with overdue maintenance`;
  } else if (alerts.length > 0) {
    return `Plan ahead: ${alerts.length} maintenance task${alerts.length > 1 ? 's' : ''} due within 30 days`;
  } else {
    return "All equipment maintenance is up to date";
  }
}
