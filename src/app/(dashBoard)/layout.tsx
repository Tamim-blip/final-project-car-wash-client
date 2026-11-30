
import { Suspense } from "react";
import {
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { DashBoardSidebar } from "@/components/dashBoard/shered/sideNavBar";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Suspense
        fallback={<div className="w-64 p-4">Loading sidebar...</div>}
      >
        <DashBoardSidebar />
      </Suspense>

      <main className="flex-1">
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  );
}
