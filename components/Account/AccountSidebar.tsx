"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { useProjects } from "@/hooks/queries/useProjects";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import CreateProjectDialog from "@/components/Projects/CreateProjectDialog";
import { AccountSidebarNavigation } from "./AccountSidebarNavigation";

interface AccountSidebarProps {
  userId: string;
}

export function AccountSidebar({ userId }: AccountSidebarProps) {
  const pathname = usePathname();
  const basePath = `/a/${userId}`;

  const [projectsExpanded, setProjectsExpanded] = useState(false);
  const [createProjectOpen, setCreateProjectOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    data: projects = [],
    isPending: isProjectsPending,
    isError: isProjectsError,
  } = useProjects();

  const handleCreateProject = () => {
    setMobileMenuOpen(false);
    setCreateProjectOpen(true);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden h-full w-64 shrink-0 border-r bg-background lg:block">
        <ScrollArea className="h-full w-full">
          <AccountSidebarNavigation
            basePath={basePath}
            pathname={pathname}
            projects={projects}
            isProjectsPending={isProjectsPending}
            isProjectsError={isProjectsError}
            projectsExpanded={projectsExpanded}
            onToggleProjects={() =>
              setProjectsExpanded((previous) => !previous)
            }
            onCreateProject={() => setCreateProjectOpen(true)}
          />
        </ScrollArea>
      </aside>

      {/* Mobile Navigation */}
      <div className="flex h-14 w-full shrink-0 items-center border-b bg-background px-3 sm:px-4 lg:hidden">
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger
            render={
              <Button variant="outline" size="sm">
                <Menu className="size-4" />
                Account Menu
              </Button>
            }
          />

          <SheetContent side="left" className="w-72 overflow-hidden p-0">
            <SheetHeader className="border-b px-5 py-4">
              <SheetTitle>Account</SheetTitle>
            </SheetHeader>

            <ScrollArea className="h-[calc(100%-73px)]">
              <AccountSidebarNavigation
                basePath={basePath}
                pathname={pathname}
                projects={projects}
                isProjectsPending={isProjectsPending}
                isProjectsError={isProjectsError}
                projectsExpanded={projectsExpanded}
                onToggleProjects={() =>
                  setProjectsExpanded((previous) => !previous)
                }
                onNavigate={() => setMobileMenuOpen(false)}
                onCreateProject={handleCreateProject}
              />
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>

      {/* Create Project Dialog */}
      <CreateProjectDialog
        open={createProjectOpen}
        onOpenChange={setCreateProjectOpen}
      />
    </>
  );
}
