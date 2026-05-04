"use client";

import { Inter } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { Chatbox } from "@/components/Chatbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ThemeProvider } from "@/components/ThemeProvider";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const metadata = {
  title: "Mastering Shadcn Studio",
  description: "Documentazione educativa su Next.js, shadcn/ui e best practices",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Load saved state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("sidebar-collapsed");
    if (saved) {
      setSidebarCollapsed(JSON.parse(saved));
    }
  }, []);

  // Save state to localStorage when changed
  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", JSON.stringify(sidebarCollapsed));
  }, [sidebarCollapsed]);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <html lang="it" suppressHydrationWarning>
      <head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <NextTopLoader
            color="#3b82f6"
            initialPosition={0.08}
            crawlSpeed={200}
            height={3}
            crawl={true}
            showSpinner={false}
            easing="ease"
            speed={200}
            shadow="0 0 10px #3b82f6,0 0 5px #3b82f6"
            zIndex={1600}
          />
          <div className="min-h-screen">
            {/* Sidebar */}
            <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />

            {/* Main Content Area */}
            <div
              className={cn(
                "transition-all duration-300",
                sidebarCollapsed ? "pl-[70px]" : "pl-[280px]",
              )}
            >
              {/* Navbar */}
              <Navbar
                sidebarCollapsed={sidebarCollapsed}
                onToggleSidebar={toggleSidebar}
              />

              {/* Main Content with top padding for navbar */}
              <ScrollArea className="h-[calc(100vh-4rem)]">
                <main className="max-w-5xl mx-auto px-8 py-8 pt-20">
                  {children}
                </main>
              </ScrollArea>
            </div>

            {/* AI Chatbox */}
            <Chatbox />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
