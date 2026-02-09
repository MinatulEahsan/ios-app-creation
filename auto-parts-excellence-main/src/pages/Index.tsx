import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { DashboardView } from "@/components/views/DashboardView";
import { DepartmentView } from "@/components/views/DepartmentView";
import { EvaluationView } from "@/components/views/EvaluationView";

export type View = "dashboard" | "department" | "evaluation";

const Index = () => {
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string | null>(null);

  const handleSelectDepartment = (id: string) => {
    setSelectedDepartmentId(id);
    setCurrentView("department");
  };
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
  <div className="flex flex-col md:flex-row min-h-screen w-full max-w-full overflow-x-hidden bg-background">
    
    <Sidebar
      currentView={currentView}
      onNavigate={setCurrentView}
      onSelectDepartment={handleSelectDepartment}
      selectedDepartmentId={selectedDepartmentId}
      isOpen={sidebarOpen}
      onClose={() => setSidebarOpen(false)}
    />

    {/* Mobile Top Bar */}
    <div className="md:hidden flex items-center justify-between p-4 border-b">
      <button
        onClick={() => setSidebarOpen(true)}
        className="text-xl"
      >
        ☰
      </button>
      <h1 className="font-semibold">Sales Pro</h1>
    </div>

    <main className="flex-1 overflow-y-auto p-4">
      {currentView === "dashboard" && (
        <DashboardView onSelectDepartment={handleSelectDepartment} />
      )}

      {currentView === "department" && selectedDepartmentId && (
        <DepartmentView
          departmentId={selectedDepartmentId}
          onBack={() => setCurrentView("dashboard")}
        />
      )}

      {currentView === "evaluation" && (
        <EvaluationView onSelectDepartment={handleSelectDepartment} />
      )}
    </main>
  </div>
);

};
export default Index;
