import { useEffect } from "react";
import { Outlet } from "react-router";
import { initializeAuth } from "@/features/auth/store/auth.store";

export function RootLayout() {
  useEffect(() => initializeAuth(), []);

  return (
    <div className="min-h-svh bg-background text-foreground">
      <Outlet />
    </div>
  );
}
