import type { RouteObject } from "react-router";
import { AuthLayout } from "@/features/auth/layouts/AuthLayout";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { RegisterPage } from "@/features/auth/pages/RegisterPage";
import { CheckEmailPage } from "@/features/auth/pages/CheckEmailPage";
import { AuthCallbackPage } from "@/features/auth/pages/AuthCallbackPage";
import { authCallbackLoader } from "@/features/auth/loaders/authCallback.loader";
import { loginAction, registerAction, resendAction } from "@/features/auth/actions/auth.actions";
import { requireGuest } from "@/App/router/guards";

/** Auth feature routes, spread into the root router in src/App/router/router.ts. */
export const authRoutes: RouteObject[] = [
  {
    element: <AuthLayout />,
    children: [
      { path: "login", loader: requireGuest, action: loginAction, Component: LoginPage },
      { path: "register", loader: requireGuest, action: registerAction, Component: RegisterPage },
      { path: "check-email", loader: requireGuest, action: resendAction, Component: CheckEmailPage },
    ],
  },
  {
    path: "auth/callback",
    loader: authCallbackLoader,
    Component: AuthCallbackPage,
  },
];
