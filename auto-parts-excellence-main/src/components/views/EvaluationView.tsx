import { departments, evaluations, kpiRecords } from "@/data/mockData";
import { getIcon } from "@/lib/icons";
import { Award, TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react";

interface EvaluationViewProps {
  onSelectDepartment: (id: string) => void;
}

const decisionConfig = {
  reward: { label: "Reward & Recognize", emoji: "🏆", className: "bg-success/10 border-success/20 text-success" },
  maintain: { label: "Maintain Course", emoji: "✅", className: "bg-info/10 border-info/20 text-info" },
  improve: { label: "Improvement Plan", emoji: "⚠️", className: "bg-warning/10 border-warning/20 text-warning" },
  restructure: { label: "Restructure", emoji: "🔄", className: "bg-destructive/10 border-destructive/20 text-destructive" },
};

export const EvaluationView = ({ onSelectDepartment }: EvaluationViewProps) => {
  const sortedEvals = [...evaluations].sort((a, b) => b.overallScore - a.overallScore);
  const bestDept = sortedEvals[0];
  const worstDept = sortedEvals[sortedEvals.length - 1];
  const avgScore = Math.round(evaluations.reduce((s, e) => s + e.overallScore, 0) / evaluations.length);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Monthly Evaluation & Decision Board</h1>
        <p className="text-sm text-muted-foreground mt-1">January 2026 — Performance review and action decisions</p>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-card rounded-xl p-5 border border-border shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Company Average</span>
          </div>
          <p className="text-3xl font-bold text-foreground">{avgScore}%</p>
        </div>
        <div className="bg-card rounded-xl p-5 border border-success/20 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Top Performer</span>
          </div>
          <p className="text-lg font-bold text-foreground">{departments.find(d => d.id === bestDept.departmentId)?.name}</p>
          <p className="text-sm text-success font-semibold">{bestDept.overallScore}%</p>
        </div>
        <div className="bg-card rounded-xl p-5 border border-warning/20 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-warning" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Needs Focus</span>
          </div>
          <p className="text-lg font-bold text-foreground">{departments.find(d => d.id === worstDept.departmentId)?.name}</p>
          <p className="text-sm text-warning font-semibold">{worstDept.overallScore}%</p>
        </div>
      </div>

      {/* Evaluation Cards */}
      <h2 className="text-lg font-semibold text-foreground mb-4">Department Evaluations & Decisions</h2>
      <div className="grid gap-4">
        {sortedEvals.map((evaluation) => {
          const dept = departments.find((d) => d.id === evaluation.departmentId)!;
          const Icon = getIcon(dept.icon);
          const deptKpis = kpiRecords.filter((k) => k.departmentId === dept.id);
          const config = decisionConfig[evaluation.decision];

          return (
            <div key={evaluation.id} className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${dept.color}15` }}>
                      <Icon className="w-5 h-5" style={{ color: dept.color }} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{dept.name}</h3>
                      <p className="text-xs text-muted-foreground">{dept.head}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`px-3 py-1.5 rounded-lg border text-sm font-medium ${config.className}`}>
                      {config.emoji} {config.label}
                    </div>
                    <button
                      onClick={() => onSelectDepartment(dept.id)}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>

                {/* KPI Summary Table */}
                <div className="rounded-lg border border-border overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/50">
                        <th className="text-left px-4 py-2 font-medium text-muted-foreground">KPI</th>
                        <th className="text-right px-4 py-2 font-medium text-muted-foreground">Target</th>
                        <th className="text-right px-4 py-2 font-medium text-muted-foreground">Actual</th>
                        <th className="text-right px-4 py-2 font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {deptKpis.map((kpi) => {
                        const pct = kpi.target === 0 ? (kpi.actual === 0 ? 100 : 0) : Math.round((kpi.actual / kpi.target) * 100);
                        const met = pct >= 100;
                        return (
                          <tr key={kpi.id} className="border-t border-border">
                            <td className="px-4 py-2.5 text-foreground">{kpi.name}</td>
                            <td className="px-4 py-2.5 text-right text-muted-foreground">{kpi.target} {kpi.unit}</td>
                            <td className="px-4 py-2.5 text-right font-medium text-foreground">{kpi.actual} {kpi.unit}</td>
                            <td className="px-4 py-2.5 text-right">
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                                met ? "bg-success/15 text-success" : pct >= 90 ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive"
                              }`}>
                                {pct}%
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Score Bar */}
                <div className="mt-4 flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">Overall:</span>
                  <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.min(evaluation.overallScore, 100)}%`,
                        backgroundColor: evaluation.overallScore >= 100 ? "hsl(var(--success))" : evaluation.overallScore >= 90 ? "hsl(var(--info))" : evaluation.overallScore >= 80 ? "hsl(var(--warning))" : "hsl(var(--destructive))",
                      }}
                    />
                  </div>
                  <span className={`text-lg font-bold ${
                    evaluation.overallScore >= 100 ? "text-success" : evaluation.overallScore >= 90 ? "text-info" : "text-warning"
                  }`}>
                    {evaluation.overallScore}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
