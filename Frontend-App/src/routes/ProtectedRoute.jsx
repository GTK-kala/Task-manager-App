import { useAuth } from "../context/AuthContext";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isAuthLoading } = useAuth();
  const location = useLocation();

  // Wait until authentication verification finishes
  if (isAuthLoading) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-background">
        {/* Animated loader */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          {/* Outer spinning ring */}
          <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-t-accent border-r-accent/30" />

          {/* Inner spinning ring */}
          <div
            className="absolute inset-3 animate-spin rounded-full border-[3px] border-transparent border-b-accent/50 border-l-accent"
            style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
          />

          {/* Center logo */}
          <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-2xl bg-accent text-xl font-black text-white shadow-lg shadow-accent/30">
            T
          </div>
        </div>

        {/* Loading text */}
        <div className="mt-7 text-center">
          <h2 className="text-lg font-bold tracking-tight text-ink">Taskly</h2>

          <p className="mt-2 text-sm text-muted">Preparing your workspace</p>

          {/* Animated dots */}
          <div className="mt-4 flex items-center justify-center gap-1.5">
            <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:0ms]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:150ms]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:300ms]" />
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
};

export default ProtectedRoute;
