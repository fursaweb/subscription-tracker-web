import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center border-b px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="-ml-1" />

        <Separator orientation="vertical" className="h-4" />

        <div>
          <p className="text-sm font-medium">Subscription Tracker</p>
          <p className="hidden text-xs text-muted-foreground sm:block">
            Manage recurring expenses in one place
          </p>
        </div>
      </div>
    </header>
  );
}
