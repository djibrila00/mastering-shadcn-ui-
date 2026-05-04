"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { getNavItems } from "@/lib/content";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useState, useEffect } from "react";

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export function Sidebar({
  collapsed: controlledCollapsed,
  onToggle,
}: SidebarProps = {}) {
  const pathname = usePathname();
  const navItems = getNavItems();
  const [internalCollapsed, setInternalCollapsed] = useState(false);

  // Use controlled state if provided, otherwise use internal state
  const isCollapsed =
    controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalCollapsed(!internalCollapsed);
    }
  };

  // Helper to get icon component from string name
  const getIcon = (iconName: string): LucideIcon => {
    const iconMap = Icons as unknown as Record<string, LucideIcon>;
    const Icon = iconMap[iconName];
    return Icon || Icons.BookOpen;
  };

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 z-40 h-screen border-r bg-muted/30 transition-all duration-300",
        isCollapsed ? "w-[70px]" : "w-[280px]",
      )}
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div
          className={cn(
            "flex h-16 items-center border-b",
            isCollapsed ? "justify-center px-2" : "justify-between px-6",
          )}
        >
          {!isCollapsed && (
            <Link href="/" className="flex items-center gap-2">
              <Icons.BookOpen className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">Mastering Shadcn</span>
            </Link>
          )}
          {isCollapsed && (
            <Link href="/" className="flex items-center justify-center">
              <Icons.BookOpen className="h-6 w-6 text-primary" />
            </Link>
          )}
          {!isCollapsed && <ThemeToggle />}
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 py-4 scroll-smooth">
          <nav className={cn("px-3", isCollapsed && "px-2")}>
            {!isCollapsed && (
              <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Capitoli
              </p>
            )}
            <ul className="space-y-1">
              {navItems.map((item) => {
                const Icon = getIcon(item.icon);
                const isActive =
                  pathname === item.href ||
                  pathname?.startsWith(`${item.href}/`);

                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center rounded-lg text-sm font-medium transition-all",
                        isCollapsed
                          ? "justify-center px-2 py-2.5"
                          : "gap-3 px-3 py-2.5",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                      title={isCollapsed ? item.title : undefined}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {!isCollapsed && (
                        <span className="truncate">{item.title}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Separator className="my-4" />

            {!isCollapsed && (
              <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Risorse
              </p>
            )}
            <ul className="space-y-1">
              <li>
                <Link
                  href="/ai-tools"
                  className={cn(
                    "flex items-center rounded-lg text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
                    isCollapsed
                      ? "justify-center px-2 py-2.5"
                      : "gap-3 px-3 py-2.5",
                  )}
                  title={isCollapsed ? "AI Tools" : undefined}
                >
                  <Icons.Cpu className="h-4 w-4 shrink-0" />
                  {!isCollapsed && <span>AI Tools</span>}
                </Link>
              </li>
              <li>
                <Link
                  href="/servizi"
                  className={cn(
                    "flex items-center rounded-lg text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
                    isCollapsed
                      ? "justify-center px-2 py-2.5"
                      : "gap-3 px-3 py-2.5",
                  )}
                  title={isCollapsed ? "Servizi Cloud" : undefined}
                >
                  <Icons.Cloud className="h-4 w-4 shrink-0" />
                  {!isCollapsed && <span>Servizi Cloud</span>}
                </Link>
              </li>
              <li>
                <Link
                  href="/inspirazione"
                  className={cn(
                    "flex items-center rounded-lg text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
                    isCollapsed
                      ? "justify-center px-2 py-2.5"
                      : "gap-3 px-3 py-2.5",
                  )}
                  title={isCollapsed ? "Inspirazione" : undefined}
                >
                  <Icons.Sparkles className="h-4 w-4 shrink-0" />
                  {!isCollapsed && <span>Inspirazione</span>}
                </Link>
              </li>
              <li>
                <Link
                  href="/teoria"
                  className={cn(
                    "flex items-center rounded-lg text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
                    isCollapsed
                      ? "justify-center px-2 py-2.5"
                      : "gap-3 px-3 py-2.5",
                  )}
                  title={isCollapsed ? "Apprendimento" : undefined}
                >
                  <Icons.BookOpen className="h-4 w-4 shrink-0" />
                  {!isCollapsed && <span>Apprendimento</span>}
                </Link>
              </li>
              <li>
                <Link
                  href="/ui-ux"
                  className={cn(
                    "flex items-center rounded-lg text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
                    isCollapsed
                      ? "justify-center px-2 py-2.5"
                      : "gap-3 px-3 py-2.5",
                  )}
                  title={isCollapsed ? "UI/UX Libraries" : undefined}
                >
                  <Icons.Palette className="h-4 w-4 shrink-0" />
                  {!isCollapsed && <span>UI/UX Libraries</span>}
                </Link>
              </li>
              {!isCollapsed && <Separator className="my-2" />}
              <li>
                <a
                  href="https://ui.shadcn.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "flex items-center rounded-lg text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
                    isCollapsed
                      ? "justify-center px-2 py-2.5"
                      : "gap-3 px-3 py-2.5",
                  )}
                  title={isCollapsed ? "shadcn/ui" : undefined}
                >
                  <Icons.ExternalLink className="h-4 w-4 shrink-0" />
                  {!isCollapsed && <span>shadcn/ui</span>}
                </a>
              </li>
              <li>
                <a
                  href="https://nextjs.org/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "flex items-center rounded-lg text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
                    isCollapsed
                      ? "justify-center px-2 py-2.5"
                      : "gap-3 px-3 py-2.5",
                  )}
                  title={isCollapsed ? "Next.js Docs" : undefined}
                >
                  <Icons.ExternalLink className="h-4 w-4 shrink-0" />
                  {!isCollapsed && <span>Next.js Docs</span>}
                </a>
              </li>
            </ul>
          </nav>
        </ScrollArea>

        {/* Footer */}
        <div className="border-t p-4">
          <p className="text-center text-xs text-muted-foreground">
            Documentazione Educativa v1.0
          </p>
        </div>
      </div>
    </aside>
  );
}
