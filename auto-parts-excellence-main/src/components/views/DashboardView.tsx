import { departments, sops, kpiRecords, evaluations } from "@/data/mockData";
import { getIcon } from "@/lib/icons";
import { TrendingUp, TrendingDown, FileText, Users, AlertTriangle, CheckCircle2 } from "lucide-react";

interface DashboardViewProps {
  onSelectDepartment: (id: string) => void;
}

const getScoreColor = (score: number) => {
  if (score >= 100) return "text-success";
  if (score >= 90) return "text-info";
  if (score >= 80) return "text-warning";
  return "text-destructive";
};

const getScoreBg = (score: number) => {
  if (score >= 100) return "bg-success/10";
  if (score >= 90) return "bg-info/10";
  if (score >= 80) return "bg-warning/10";
  return "bg-destructive/10";
};

const getDecisionBadge = (decision: string) => {
  switch (decision) {
    case "reward": return { label: "Reward", className: "bg-success/15 text-success border border-success/20" };
    case "maintain": return { label: "Maintain", className: "bg-info/15 text-info border border-info/20" };
    case "improve": return { label: "Needs Improvement", className: "bg-warning/15 text-warning border border-warning/20" };
    case "restructure": return { label: "Restructure", className: "bg-destructive/15 text-destructive border border-destructive/20" };
    default: return { label: decision, className: "bg-muted text-muted-foreground" };
  }
};

export const DashboardView = ({ onSelectDepartment }: DashboardViewProps) => {
  const totalSOPs = sops.length;
  const activeSOPs = sops.filter((s) => s.status === "active").length;
  const totalEmployees = departments.reduce((sum, d) => sum + d.employeeCount, 0);
  const avgScore = Math.round(evaluations.reduce((sum, e) => sum + e.overallScore, 0) / evaluations.length);
  const needsAttention = evaluations.filter((e) => e.overallScore < 90).length;

  return (
  <div className="p-4 sm:p-6 md:p-8">
    {/* Header */}
    <div className="mb-6 md:mb-8">
      <h1 className="text-xl sm:text-2xl font-bold text-foreground">
        Sales Pro Dashboard
      </h1>
      <p className="text-xs sm:text-sm text-muted-foreground mt-1">
        January 2026 — Auto Parts Yards & Parts SOP Management
      </p>
    </div>

    {/* Summary Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 md:mb-8">
      <div className="bg-card rounded-xl p-4 sm:p-5 border border-border shadow-sm">
        <div className="flex items-center justify-between mb-2 sm:mb-3">
          <span className="text-[10px] sm:text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Total SOPs
          </span>
          <FileText className="w-4 h-4 text-primary" />
        </div>
        <p className="text-2xl sm:text-3xl font-bold text-foreground">
          {totalSOPs}
        </p>
        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
          {activeSOPs} active
        </p>
      </div>

      <div className="bg-card rounded-xl p-4 sm:p-5 border border-border shadow-sm">
        <div className="flex items-center justify-between mb-2 sm:mb-3">
          <span className="text-[10px] sm:text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Departments
          </span>
          <Users className="w-4 h-4 text-info" />
        </div>
        <p className="text-2xl sm:text-3xl font-bold text-foreground">
          {departments.length}
        </p>
        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
          {totalEmployees} employees
        </p>
      </div>

      <div className="bg-card rounded-xl p-4 sm:p-5 border border-border shadow-sm">
        <div className="flex items-center justify-between mb-2 sm:mb-3">
          <span className="text-[10px] sm:text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Avg KPI Score
          </span>
          {avgScore >= 95 ? (
            <TrendingUp className="w-4 h-4 text-success" />
          ) : (
            <TrendingDown className="w-4 h-4 text-warning" />
          )}
        </div>
        <p className={`text-2xl sm:text-3xl font-bold ${getScoreColor(avgScore)}`}>
          {avgScore}%
        </p>
        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
          across all departments
        </p>
      </div>

      <div className="bg-card rounded-xl p-4 sm:p-5 border border-border shadow-sm">
        <div className="flex items-center justify-between mb-2 sm:mb-3">
          <span className="text-[10px] sm:text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Attention Needed
          </span>
          <AlertTriangle className="w-4 h-4 text-warning" />
        </div>
        <p className="text-2xl sm:text-3xl font-bold text-foreground">
          {needsAttention}
        </p>
        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
          departments below 90%
        </p>
      </div>
    </div>

    {/* Department Performance */}
    <h2 className="text-base sm:text-lg font-semibold text-foreground mb-4">
      Department Performance
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {departments.map((dept) => {
        const Icon = getIcon(dept.icon);
        const evaluation = evaluations.find((e) => e.departmentId === dept.id);
        const deptKpis = kpiRecords.filter((k) => k.departmentId === dept.id);
        const deptSops = sops.filter((s) => s.departmentId === dept.id);
        const badge = getDecisionBadge(evaluation?.decision || "maintain");

        return (
          <button
            key={dept.id}
            onClick={() => onSelectDepartment(dept.id)}
            className="bg-card rounded-xl p-4 sm:p-5 border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all text-left"
          >
            <div className="flex items-start justify-between mb-3 sm:mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${dept.color}15` }}
                >
                  <Icon
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    style={{ color: dept.color }}
                  />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-foreground">
                    {dept.name}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">
                    {dept.head} · {dept.employeeCount} staff
                  </p>
                </div>
              </div>

              <span
                className={`text-[10px] font-medium px-2 py-1 rounded-full ${badge.className}`}
              >
                {badge.label}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center sm:text-left">
              <div>
                <p className="text-[10px] text-muted-foreground">KPI</p>
                <p className={`text-lg font-bold ${getScoreColor(evaluation?.overallScore || 0)}`}>
                  {evaluation?.overallScore}%
                </p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">SOPs</p>
                <p className="text-lg font-bold">{deptSops.length}</p>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">KPIs</p>
                <p className="text-lg font-bold">{deptKpis.length}</p>
              </div>
            </div>

            <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.min(evaluation?.overallScore || 0, 100)}%`,
                  backgroundColor:
                    evaluation?.overallScore && evaluation.overallScore >= 100
                      ? "hsl(var(--success))"
                      : evaluation?.overallScore && evaluation.overallScore >= 90
                      ? "hsl(var(--info))"
                      : evaluation?.overallScore && evaluation.overallScore >= 80
                      ? "hsl(var(--warning))"
                      : "hsl(var(--destructive))",
                }}
              />
            </div>
          </button>
        );
      })}
    </div>
  </div>
);
};
