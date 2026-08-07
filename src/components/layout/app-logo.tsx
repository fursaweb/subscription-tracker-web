import Link from "next/link";
import { WalletCards } from "lucide-react";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppLogo() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          render={<Link href="/dashboard" />}
          size="lg"
          className="data-[state=open]:bg-sidebar-accent"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-violet-600 to-indigo-500 text-white shadow-sm">
            <WalletCards className="size-4" />
          </span>

          <span className="grid flex-1 text-left leading-tight">
            <span className="truncate font-semibold">Subscription Tracker</span>
            <span className="truncate text-xs text-muted-foreground">
              Personal finance
            </span>
          </span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
