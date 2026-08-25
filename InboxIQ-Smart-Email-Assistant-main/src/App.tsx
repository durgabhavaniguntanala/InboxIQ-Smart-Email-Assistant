import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { ThemeProvider } from "@/components/theme-provider";

import LandingPage from "@/pages/LandingPage";
import Dashboard from "@/pages/Dashboard";
import EmailDetailsPage from "@/pages/EmailDetailsPage";


/* ============================================================
   PROTECTED ROUTE
   ============================================================ */

function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const location = useLocation();

  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] =
    useState(false);


  useEffect(() => {

    let cancelled = false;


    const checkAuthentication =
      async () => {

        try {

          const response = await fetch(
            "https://inboxiq-backend-6ybk.onrender.com/auth/status",
            {
              credentials: "include",
              cache: "no-store",
            }
          );


          if (!response.ok) {
            throw new Error(
              "Authentication check failed"
            );
          }


          const data =
            await response.json();


          if (!cancelled) {

            setAuthenticated(
              data.authenticated === true
            );

            setChecking(false);
          }


        } catch (error) {

          console.error(
            "AUTH CHECK ERROR:",
            error
          );


          if (!cancelled) {

            setAuthenticated(false);

            setChecking(false);
          }
        }
      };


    checkAuthentication();


    return () => {
      cancelled = true;
    };

  }, []);


  if (checking) {

    return (
      <div className="min-h-screen flex items-center justify-center bg-background">

        <div className="text-sm text-muted-foreground">
          Checking authentication...
        </div>

      </div>
    );
  }


  if (!authenticated) {

    return (
      <Navigate
        to="/"
        replace
        state={{
          from: location.pathname,
        }}
      />
    );
  }


  return <>{children}</>;
}


/* ============================================================
   APP
   ============================================================ */

export default function App() {

  return (
    <ThemeProvider
      defaultTheme="light"
      storageKey="inboxiq-theme"
    >

      <BrowserRouter>

        <Routes>

          {/* HOME */}

          <Route
            path="/"
            element={<LandingPage />}
          />


          {/* PROTECTED DASHBOARD */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />


          {/* PROTECTED EMAIL DETAILS */}

          <Route
            path="/email/:id"
            element={
              <ProtectedRoute>
                <EmailDetailsPage />
              </ProtectedRoute>
            }
          />


          {/* UNKNOWN ROUTES */}

          <Route
            path="*"
            element={
              <Navigate
                to="/"
                replace
              />
            }
          />

        </Routes>

      </BrowserRouter>

    </ThemeProvider>
  );
}