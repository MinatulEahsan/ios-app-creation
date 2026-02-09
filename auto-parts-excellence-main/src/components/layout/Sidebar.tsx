import { LayoutDashboard, ClipboardList, BarChart3, ChevronRight } from "lucide-react";
import { departments } from "@/data/mockData";
import { getIcon } from "@/lib/icons";
import type { View } from "@/pages/Index";

interface SidebarProps {
  currentView: View;
  onNavigate: (view: View) => void;
  onSelectDepartment: (id: string) => void;
  selectedDepartmentId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar = ({
  currentView,
  onNavigate,
  onSelectDepartment,
  selectedDepartmentId,
  isOpen,
  onClose,
}: SidebarProps) => {
  return (
    <>
  {/* Overlay */}
  {isOpen && (
    <div
      className="fixed inset-0 bg-black/40 z-40 md:hidden"
      onClick={onClose}
    />
  )}

  <aside
    className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border transform transition-transform duration-300 ${
      isOpen ? "translate-x-0" : "-translate-x-full"
    } md:translate-x-0`}
  >

      {/* Logo */}
      <div className="p-5 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <ClipboardList className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-sidebar-primary-foreground">Sales Pro</h1>
            <p className="text-xs text-sidebar-foreground/60">SOP Management</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40">Main</p>
        <button
         onClick={() => {
  onNavigate("dashboard");
  onClose();
}}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
            currentView === "dashboard"
              ? "bg-sidebar-accent text-sidebar-primary"
              : "hover:bg-sidebar-accent/50 text-sidebar-foreground/70"
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </button>
        <button
         onClick={() => {
  onNavigate("evaluation");
  onClose();
}}

          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
            currentView === "evaluation"
              ? "bg-sidebar-accent text-sidebar-primary"
              : "hover:bg-sidebar-accent/50 text-sidebar-foreground/70"
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Monthly Evaluation
        </button>

        <p className="px-3 pt-4 pb-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40">Departments</p>
        {departments.map((dept) => {
          const Icon = getIcon(dept.icon);
          const isSelected = currentView === "department" && selectedDepartmentId === dept.id;
          return (
            <button
              key={dept.id}
                onClick={() => {
          onSelectDepartment(dept.id);
             onClose();
                      }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors group ${
                isSelected
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "hover:bg-sidebar-accent/50 text-sidebar-foreground/70"
              }`}
            >
              <Icon className="w-4 h-4" style={{ color: dept.color }} />
              <span className="flex-1 text-left truncate">{dept.name}</span>
              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <p className="text-[10px] text-sidebar-foreground/40 text-center">© 2026 AutoParts Yards</p>
      </div>
    </aside>
    </>
  );
};
