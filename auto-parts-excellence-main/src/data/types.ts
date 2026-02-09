export interface Department {
  id: string;
  name: string;
  icon: string;
  color: string;
  head: string;
  employeeCount: number;
}

export interface SOP {
  id: string;
  departmentId: string;
  title: string;
  description: string;
  version: string;
  lastUpdated: string;
  status: "active" | "review" | "draft" | "archived";
  steps: number;
}

export interface KPIRecord {
  id: string;
  departmentId: string;
  name: string;
  target: number;
  actual: number;
  unit: string;
  month: string;
  year: number;
}

export interface MonthlyEvaluation {
  id: string;
  departmentId: string;
  month: string;
  year: number;
  overallScore: number;
  decision: "reward" | "maintain" | "improve" | "restructure";
  notes: string;
}
