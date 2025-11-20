import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { getAuthState } from "@/lib/mockData";

import Home from "@/pages/home";
import About from "@/pages/about";
import Features from "@/pages/features";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import Questionnaire from "@/pages/questionnaire";
import Dashboard from "@/pages/dashboard";
import DashboardChapters from "@/pages/dashboard-chapters";
import DashboardQuizzes from "@/pages/dashboard-quizzes";
import DashboardSettings from "@/pages/dashboard-settings";
import NotFound from "@/pages/not-found";

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-background">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
          </header>
          <main className="flex-1 overflow-auto bg-background">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function Router() {
  const authState = getAuthState();

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/features" component={Features} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/questionnaire" component={Questionnaire} />
      
      <Route path="/dashboard">
        {authState.isAuthenticated ? (
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        ) : (
          <Login />
        )}
      </Route>

      <Route path="/dashboard/chapters">
        {authState.isAuthenticated ? (
          <DashboardLayout>
            <DashboardChapters />
          </DashboardLayout>
        ) : (
          <Login />
        )}
      </Route>

      <Route path="/dashboard/quizzes">
        {authState.isAuthenticated ? (
          <DashboardLayout>
            <DashboardQuizzes />
          </DashboardLayout>
        ) : (
          <Login />
        )}
      </Route>

      <Route path="/dashboard/settings">
        {authState.isAuthenticated ? (
          <DashboardLayout>
            <DashboardSettings />
          </DashboardLayout>
        ) : (
          <Login />
        )}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
