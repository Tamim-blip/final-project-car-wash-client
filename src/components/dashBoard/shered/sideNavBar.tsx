
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Building2,
  UserCog,
  Settings,
  BarChart3,
  Package,
  ShoppingBag,
  ClipboardList,
  User,
  Store,
  Truck,
  ShieldCheck,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";


const NAV_LINKS = {
  admin: [
    {
      title: "Overview",
      url: "/dashBoard/admin",
      icon: LayoutDashboard,
    },
    {
      title: "Users",
      url: "/dashBoard/admin/users",
      icon: Users,
    },
    {
      title: "Branch Managers",
      url: "/dashBoard/admin/branch-managers",
      icon: UserCog,
    },
    {
      title: "Branches",
      url: "/dashBoard/admin/branches",
      icon: Building2,
    },
    {
      title: "Inventory",
      url: "/dashBoard/admin/inventory",
      icon: Package,
    },
    {
      title: "Reports",
      url: "/dashBoard/admin/reports",
      icon: BarChart3,
    },
    {
      title: "Settings",
      url: "/dashBoard/admin/settings",
      icon: Settings,
    },
  ],

  branchManager: [
    {
      title: "Overview",
      url: "/dashBoard/branch-manager",
      icon: LayoutDashboard,
    },
    {
      title: "Staff Management",
      url: "/dashBoard/branch-manager/staff",
      icon: Users,
    },
    {
      title: "Inventory",
      url: "/dashBoard/branch-manager/inventory",
      icon: Package,
    },
    {
      title: "Orders",
      url: "/dashBoard/branch-manager/orders",
      icon: ShoppingBag,
    },
    {
      title: "Suppliers",
      url: "/dashBoard/branch-manager/suppliers",
      icon: Truck,
    },
    {
      title: "Reports",
      url: "/dashBoard/branch-manager/reports",
      icon: BarChart3,
    },
    {
      title: "Settings",
      url: "/dashBoard/branch-manager/settings",
      icon: Settings,
    },
  ],

  user: [
    {
      title: "Overview",
      url: "/dashBoard",
      icon: LayoutDashboard,
    },
    {
      title: "My Orders",
      url: "/dashBoard/orders",
      icon: ShoppingBag,
    },
    {
      title: "Products",
      url: "/dashBoard/products",
      icon: Store,
    },
    {
      title: "My Activity",
      url: "/dashBoard/activity",
      icon: ClipboardList,
    },
    {
      title: "My Profile",
      url: "/dashBoard/profile",
      icon: User,
    },
    {
      title: "Settings",
      url: "/dashBoard/settings",
      icon: Settings,
    },
  ],
};


export async function DashBoardSidebar() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;

  const role = user?.role as keyof typeof NAV_LINKS;

  const navItems = NAV_LINKS[role] ?? NAV_LINKS.user;

  const userName = user?.name ?? "User";
  const userEmail = user?.email ?? "";
  const userImage = user?.image ?? "";

  return (
    <Sidebar>
      {/* Header */}
      <SidebarHeader className="border-b px-4 py-4">
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShieldCheck className="size-5" />
          </div>

          <span className="text-xl font-bold tracking-tight">
            YourBrand
          </span>
        </Link>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {role === "branchManager"
              ? "Branch Management"
              : `${role ?? "User"} Dashboard`}
          </SidebarGroupLabel>

          <SidebarMenu>
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <SidebarMenuItem key={item.url}>
                  <Link
                    href={item.url}
                    title={item.title}
                    className="flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring [&>span]:truncate [&>svg]:size-4 [&>svg]:shrink-0"
                  >
                      <Icon className="size-4" />
                      <span>{item.title}</span>
                  </Link>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="border-t p-3">
        <div className="flex items-center gap-3">
          <Avatar className="size-10">
            <AvatarImage
              src={userImage}
              alt={userName}
            />
            <AvatarFallback>
              {userName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-semibold">
              {userName}
            </span>

            <span className="truncate text-xs text-muted-foreground">
              {userEmail}
            </span>

            <span className="text-xs font-medium capitalize text-primary">
              {role ?? "user"}
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
