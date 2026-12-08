"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AdminAuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("wae_cms_token");
    if (!token) {
      router.push("/secret-cms-login");
      return;
    }

    let cancelled = false;

    const logoutAndRedirect = () => {
      localStorage.removeItem("wae_cms_token");
      window.location.href = "/secret-cms-login";
    };

    // Set up fetch interceptor to append authorization header
    const originalFetch = window.fetch;
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const currentToken = localStorage.getItem("wae_cms_token");
      let modifiedInit = init || {};

      const urlString = typeof input === "string" 
        ? input 
        : input instanceof URL 
          ? input.toString() 
          : (input as Request).url;

      const isProtectedApi = 
        urlString.startsWith("/api/admin") || 
        urlString.startsWith("/api/analytics") || 
        urlString.startsWith("/api/auth/session") ||
        (urlString.startsWith("/api/subscribers") && (!init?.method || init.method.toUpperCase() === "GET"));

      if (currentToken && isProtectedApi) {
        const headers = new Headers(modifiedInit.headers || {});
        headers.set("Authorization", `Bearer ${currentToken}`);
        modifiedInit = { ...modifiedInit, headers };
      }

      const response = await originalFetch(input, modifiedInit);

      if (response.status === 401 && isProtectedApi) {
        logoutAndRedirect();
      }

      return response;
    };

    const verifySession = async () => {
      const currentToken = localStorage.getItem("wae_cms_token");
      if (!currentToken) {
        router.push("/secret-cms-login");
        return;
      }

      try {
        const res = await window.fetch("/api/auth/session", { cache: "no-store" });
        if (!cancelled && res.ok) {
          setIsAuthenticated(true);
        } else if (!cancelled && res.status === 401) {
          logoutAndRedirect();
        }
      } catch {
        if (!cancelled) {
          logoutAndRedirect();
        }
      }
    };

    verifySession();
    window.addEventListener("focus", verifySession);

    return () => {
      cancelled = true;
      window.removeEventListener("focus", verifySession);
      // Restore original fetch if unmounted
      window.fetch = originalFetch;
    };
  }, [router]);

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-white">
        <div className="text-sm font-medium tracking-wide" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
          Authenticating...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
