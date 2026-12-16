import { createElement } from "react";
import { createBrowserRouter } from "react-router";
import { RootLayout } from "@/App/layouts/RootLayout";
import { AppLayout } from "@/App/layouts/AppLayout";
import { RootErrorBoundary } from "@/App/layouts/RootErrorBoundary";
import { LandingPage } from "@/App/pages/public/LandingPage";
import { NotFoundPage } from "@/App/pages/public/NotFoundPage";
import { HomePage } from "@/features/home/pages/HomePage";
import { authRoutes } from "@/features/auth/routes";
import { requireAuth } from "@/App/router/guards";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: createElement(RootErrorBoundary),
    children: [
      { index: true, Component: LandingPage },
      ...authRoutes,
      {
        // Protected app shell: the guard runs before any child route renders.
        loader: requireAuth,
        Component: AppLayout,
        children: [{ path: "home", Component: HomePage }],
      },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
