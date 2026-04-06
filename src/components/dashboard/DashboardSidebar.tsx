import { LayoutDashboard, BarChart3, BrainCircuit, ShieldCheck, Wrench, Settings } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Overview", icon: LayoutDashboard },
  { title: "Analytics", icon: BarChart3 },
  { title: "Predictions", icon: BrainCircuit },
  { title: "Alerts", icon: ShieldCheck },
  { title: "Maintenance", icon: Wrench },
  { title: "Settings", icon: Settings },
];

export default function DashboardSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const [activeItem, setActiveItem] = useState("Overview");

  return (
    <Sidebar collapsible="icon">
      <SidebarContent className="pt-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => setActiveItem(item.title)}
                    className={`transition-colors cursor-pointer ${activeItem === item.title ? "bg-primary/10 text-primary" : "text-sidebar-foreground hover:text-foreground hover:bg-sidebar-accent"}`}
                  >
                    <item.icon size={18} className="shrink-0" />
                    {!collapsed && <span className="text-sm">{item.title}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}