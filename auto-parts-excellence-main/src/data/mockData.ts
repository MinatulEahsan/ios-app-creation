import { Department, SOP, KPIRecord, MonthlyEvaluation } from "./types";

export const departments: Department[] = [
  { id: "sales", name: "Sales", icon: "ShoppingCart", color: "hsl(32, 95%, 50%)", head: "Mike Johnson", employeeCount: 12 },
  { id: "inventory", name: "Inventory Management", icon: "Package", color: "hsl(210, 92%, 45%)", head: "Sarah Williams", employeeCount: 8 },
  { id: "dismantling", name: "Dismantling & Processing", icon: "Wrench", color: "hsl(142, 71%, 40%)", head: "Carlos Rivera", employeeCount: 15 },
  { id: "quality", name: "Quality Control", icon: "ShieldCheck", color: "hsl(280, 68%, 50%)", head: "Lisa Chen", employeeCount: 6 },
  { id: "customer-service", name: "Customer Service", icon: "Headphones", color: "hsl(173, 58%, 39%)", head: "James Brown", employeeCount: 10 },
  { id: "logistics", name: "Logistics & Shipping", icon: "Truck", color: "hsl(14, 89%, 55%)", head: "Patricia Davis", employeeCount: 9 },
];

export const sops: SOP[] = [
  // Sales
  { id: "sop-1", departmentId: "sales", title: "Customer Inquiry Handling", description: "Standard process for handling walk-in and phone inquiries for auto parts", version: "2.1", lastUpdated: "2025-12-15", status: "active", steps: 8 },
  { id: "sop-2", departmentId: "sales", title: "Part Pricing & Quotation", description: "Pricing methodology and quote generation for salvaged parts", version: "1.4", lastUpdated: "2025-11-20", status: "active", steps: 6 },
  { id: "sop-3", departmentId: "sales", title: "Warranty Claims Processing", description: "Handling warranty claims for sold auto parts", version: "3.0", lastUpdated: "2026-01-05", status: "active", steps: 10 },
  // Inventory
  { id: "sop-4", departmentId: "inventory", title: "Vehicle Intake & Cataloging", description: "Process for receiving and cataloging new salvage vehicles", version: "2.0", lastUpdated: "2025-10-30", status: "active", steps: 12 },
  { id: "sop-5", departmentId: "inventory", title: "Parts Tagging & Storage", description: "Labeling, categorizing, and storing dismantled parts", version: "1.8", lastUpdated: "2026-01-10", status: "active", steps: 9 },
  { id: "sop-6", departmentId: "inventory", title: "Stock Audit Procedures", description: "Monthly and quarterly stock verification processes", version: "1.2", lastUpdated: "2025-09-15", status: "review", steps: 7 },
  // Dismantling
  { id: "sop-7", departmentId: "dismantling", title: "Vehicle Dismantling Safety", description: "Safety protocols for vehicle dismantling operations", version: "4.0", lastUpdated: "2026-01-20", status: "active", steps: 15 },
  { id: "sop-8", departmentId: "dismantling", title: "Fluid Drainage & Disposal", description: "Environmental compliance for fluid handling", version: "3.2", lastUpdated: "2025-12-01", status: "active", steps: 11 },
  { id: "sop-9", departmentId: "dismantling", title: "Engine & Transmission Removal", description: "Procedures for removing major drivetrain components", version: "2.5", lastUpdated: "2025-11-10", status: "active", steps: 14 },
  // Quality
  { id: "sop-10", departmentId: "quality", title: "Parts Inspection Checklist", description: "Quality grading and inspection criteria for salvaged parts", version: "2.3", lastUpdated: "2026-01-15", status: "active", steps: 10 },
  { id: "sop-11", departmentId: "quality", title: "Defect Reporting Process", description: "Documenting and escalating quality issues", version: "1.5", lastUpdated: "2025-08-20", status: "active", steps: 6 },
  // Customer Service
  { id: "sop-12", departmentId: "customer-service", title: "Complaint Resolution", description: "Escalation and resolution workflow for customer complaints", version: "2.0", lastUpdated: "2025-12-28", status: "active", steps: 8 },
  { id: "sop-13", departmentId: "customer-service", title: "Return & Exchange Policy", description: "Processing returns and exchanges for auto parts", version: "1.7", lastUpdated: "2025-11-05", status: "review", steps: 7 },
  // Logistics
  { id: "sop-14", departmentId: "logistics", title: "Order Fulfillment Process", description: "Pick, pack, and ship procedures for parts orders", version: "2.1", lastUpdated: "2026-01-08", status: "active", steps: 9 },
  { id: "sop-15", departmentId: "logistics", title: "Delivery Tracking & Confirmation", description: "Shipment tracking and delivery confirmation procedures", version: "1.3", lastUpdated: "2025-10-15", status: "active", steps: 5 },
];

export const kpiRecords: KPIRecord[] = [
  // Sales KPIs
  { id: "kpi-1", departmentId: "sales", name: "Monthly Revenue Target", target: 150000, actual: 162000, unit: "$", month: "January", year: 2026 },
  { id: "kpi-2", departmentId: "sales", name: "Conversion Rate", target: 35, actual: 31, unit: "%", month: "January", year: 2026 },
  { id: "kpi-3", departmentId: "sales", name: "Average Order Value", target: 280, actual: 305, unit: "$", month: "January", year: 2026 },
  { id: "kpi-4", departmentId: "sales", name: "Customer Satisfaction Score", target: 90, actual: 87, unit: "%", month: "January", year: 2026 },
  // Inventory KPIs
  { id: "kpi-5", departmentId: "inventory", name: "Stock Accuracy Rate", target: 98, actual: 96.5, unit: "%", month: "January", year: 2026 },
  { id: "kpi-6", departmentId: "inventory", name: "Vehicles Processed", target: 40, actual: 44, unit: "units", month: "January", year: 2026 },
  { id: "kpi-7", departmentId: "inventory", name: "Parts Cataloged per Day", target: 120, actual: 115, unit: "parts", month: "January", year: 2026 },
  // Dismantling KPIs
  { id: "kpi-8", departmentId: "dismantling", name: "Safety Incident Rate", target: 0, actual: 1, unit: "incidents", month: "January", year: 2026 },
  { id: "kpi-9", departmentId: "dismantling", name: "Vehicles Dismantled", target: 35, actual: 38, unit: "units", month: "January", year: 2026 },
  { id: "kpi-10", departmentId: "dismantling", name: "Parts Yield per Vehicle", target: 85, actual: 89, unit: "%", month: "January", year: 2026 },
  // Quality KPIs
  { id: "kpi-11", departmentId: "quality", name: "Defect Detection Rate", target: 99, actual: 97.8, unit: "%", month: "January", year: 2026 },
  { id: "kpi-12", departmentId: "quality", name: "Inspection Throughput", target: 200, actual: 210, unit: "parts/day", month: "January", year: 2026 },
  // Customer Service KPIs
  { id: "kpi-13", departmentId: "customer-service", name: "First Response Time", target: 15, actual: 12, unit: "min", month: "January", year: 2026 },
  { id: "kpi-14", departmentId: "customer-service", name: "Resolution Rate", target: 92, actual: 88, unit: "%", month: "January", year: 2026 },
  { id: "kpi-15", departmentId: "customer-service", name: "CSAT Score", target: 4.5, actual: 4.3, unit: "/5", month: "January", year: 2026 },
  // Logistics KPIs
  { id: "kpi-16", departmentId: "logistics", name: "On-Time Delivery Rate", target: 95, actual: 92, unit: "%", month: "January", year: 2026 },
  { id: "kpi-17", departmentId: "logistics", name: "Order Accuracy", target: 99, actual: 98.5, unit: "%", month: "January", year: 2026 },
  { id: "kpi-18", departmentId: "logistics", name: "Avg Shipping Time", target: 2, actual: 2.3, unit: "days", month: "January", year: 2026 },
];

export const evaluations: MonthlyEvaluation[] = departments.map((dept) => {
  const deptKpis = kpiRecords.filter((k) => k.departmentId === dept.id);
  const avgScore = deptKpis.length > 0
    ? Math.round(deptKpis.reduce((sum, k) => {
        const pct = k.target === 0 ? (k.actual === 0 ? 100 : 0) : (k.actual / k.target) * 100;
        return sum + Math.min(pct, 120);
      }, 0) / deptKpis.length)
    : 0;

  let decision: MonthlyEvaluation["decision"] = "maintain";
  if (avgScore >= 105) decision = "reward";
  else if (avgScore >= 95) decision = "maintain";
  else if (avgScore >= 80) decision = "improve";
  else decision = "restructure";

  return {
    id: `eval-${dept.id}`,
    departmentId: dept.id,
    month: "January",
    year: 2026,
    overallScore: avgScore,
    decision,
    notes: "",
  };
});
