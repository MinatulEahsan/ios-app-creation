import { departments, sops, kpiRecords, evaluations } from "@/data/mockData";
import { getIcon } from "@/lib/icons";
import { ArrowLeft, FileText, CheckCircle2, AlertCircle, Clock } from "lucide-react";

interface DepartmentViewProps {
  departmentId: string;
  onBack: () => void;
}

export const DepartmentView = ({ departmentId, onBack }: DepartmentViewProps) => {
  const dept = departments.find((d) => d.id === departmentId);
  const deptSops = sops.filter((s) => s.departmentId === departmentId);
  const deptKpis = kpiRecords.filter((k) => k.departmentId === departmentId);
  const evaluation = evaluations.find((e) => e.departmentId === departmentId);

  if (!dept) return null;
  const Icon = getIcon(dept.icon);

  return (
    <div className="p-8">
      {/* Header */}
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </button>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${dept.color}15` }}>
          <Icon className="w-6 h-6" style={{ color: dept.color }} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{dept.name}</h1>
          <p className="text-sm text-muted-foreground">Head: {dept.head} · {dept.employeeCount} employees</p>
        </div>
      </div>

      {/* SOPs Section */}
      <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <FileText className="w-5 h-5 text-primary" />
        Standard Operating Procedures ({deptSops.length})
      </h2>
      <div className="grid gap-3 mb-10">
        {deptSops.map((sop) => (
          <div key={sop.id} className="bg-card rounded-xl p-5 border border-border shadow-sm">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-foreground">{sop.title}</h3>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    sop.status === "active" ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
                  }`}>
                    {sop.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{sop.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-5 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> v{sop.version}</span>
              <span>Updated: {sop.lastUpdated}</span>
              <span>{sop.steps} steps</span>
            </div>
          </div>
        ))}
      </div>

      {/* KPIs Section */}
      <h2 className="text-lg font-semibold text-foreground mb-4">KPI Performance — January 2026</h2>
      <div className="grid gap-3">
        {deptKpis.map((kpi) => {
          const pct = kpi.target === 0 ? (kpi.actual === 0 ? 100 : 0) : Math.round((kpi.actual / kpi.target) * 100);
          const met = pct >= 100;
          // For metrics where lower is better (like incidents, response time)
          const lowerIsBetter = kpi.name.includes("Incident") || kpi.name.includes("Time");
          const effectiveMet = lowerIsBetter ? kpi.actual <= kpi.target : met;
          const effectivePct = lowerIsBetter ? (kpi.target === 0 ? (kpi.actual === 0 ? 100 : 0) : Math.round((kpi.target / Math.max(kpi.actual, 0.01)) * 100)) : pct;

          return (
            <div key={kpi.id} className="bg-card rounded-xl p-5 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {effectiveMet ? (
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-warning" />
                  )}
                  <h3 className="font-medium text-foreground">{kpi.name}</h3>
                </div>
                <span className={`text-sm font-bold ${effectiveMet ? "text-success" : effectivePct >= 90 ? "text-warning" : "text-destructive"}`}>
                  {effectivePct}%
                </span>
              </div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Target: {kpi.target} {kpi.unit}</span>
                <span className="font-medium text-foreground">Actual: {kpi.actual} {kpi.unit}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(effectivePct, 100)}%`,
                    backgroundColor: effectiveMet ? "hsl(var(--success))" : effectivePct >= 90 ? "hsl(var(--warning))" : "hsl(var(--destructive))",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Overall Score */}
      {evaluation && (
        <div className="mt-8 bg-card rounded-xl p-6 border border-border shadow-sm">
          <h2 className="text-lg font-semibold text-foreground mb-2">Monthly Assessment</h2>
          <div className="flex items-center gap-8">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Overall Score</p>
              <p className={`text-4xl font-bold ${evaluation.overallScore >= 100 ? "text-success" : evaluation.overallScore >= 90 ? "text-info" : "text-warning"}`}>
                {evaluation.overallScore}%
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Decision</p>
              <span className={`inline-block mt-1 text-sm font-semibold px-3 py-1.5 rounded-lg ${
                evaluation.decision === "reward" ? "bg-success/15 text-success" :
                evaluation.decision === "maintain" ? "bg-info/15 text-info" :
                evaluation.decision === "improve" ? "bg-warning/15 text-warning" :
                "bg-destructive/15 text-destructive"
              }`}>
                {evaluation.decision === "reward" ? "🏆 Reward & Recognize" :
                 evaluation.decision === "maintain" ? "✅ Maintain Course" :
                 evaluation.decision === "improve" ? "⚠️ Improvement Plan Needed" :
                 "🔄 Restructure Required"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
