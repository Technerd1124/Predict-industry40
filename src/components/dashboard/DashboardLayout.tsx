import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import DashboardSidebar from "./DashboardSidebar";
import Navbar from "./Navbar";

interface DashboardLayoutProps {
  onGenerateData: () => void;
  status: "normal" | "warning" | "failure";
}

export default function DashboardLayout({ onGenerateData, status }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar onGenerateData={onGenerateData} status={status} />
          <div className="flex items-center border-b border-border/30 px-4 h-10">
            <SidebarTrigger />
          </div>
          <main className="flex-1 p-4 md:p-6 space-y-6 grid-pattern overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
