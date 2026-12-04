
import Link from "next/link";
import {
  
  Users,
  Building2,
  CalendarCheck,
  UserCircle,
  PlusCircle,
  BriefcaseBusiness,
  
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
      title: "Bookings",
      url: "/dashBoard/admin/bookings",
      icon: CalendarCheck,
    },
    {
      title: "Users",
      url: "/dashBoard/admin/users",
      icon: Users,
    },
    {
      title: "Branches",
      url: "/dashBoard/admin/branches",
      icon: Building2,
    },
    {
      title: "Services",
      url: "/dashBoard/admin/services",
      icon: BriefcaseBusiness,
    },
    {
      title: "Profile",
      url: "/dashBoard/admin/profile",
      icon: UserCircle,
    },
  ],

  branchManager: [
    {
      title: "Bookings",
      url: "/dashBoard/branchManager/bookings",
      icon: CalendarCheck,
    },
    {
      title: "Add Service",
      url: "/dashBoard/branchManager/add-service",
      icon: PlusCircle,
    },
    {
      title: "Services",
      url: "/dashBoard/branchManager/services",
      icon: BriefcaseBusiness,
    },
    {
      title: "Profile",
      url: "/dashBoard/branchManager/profile",
      icon: UserCircle,
    },
  ],

  user: [
    {
      title: "Bookings",
      url: "/dashBoard/user/bookings",
      icon: CalendarCheck,
    },
    {
      title: "Profile",
      url: "/dashBoard/user/profile",
      icon: UserCircle,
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
       <Link href={'/'}>
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-2xl font-black text-[#071a2c]">
                W
              </div>

              <div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                  Wash<span className="text-cyan-400">Pro</span>
                </h1>

                <p className="text-xs tracking-[3px] text-slate-400">
                  PREMIUM CAR CARE
                </p>
              </div>
            </div>
          </div>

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
