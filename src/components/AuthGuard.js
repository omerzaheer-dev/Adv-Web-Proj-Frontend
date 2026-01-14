"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserDetails, setInitialized } from "@/lib/features/authSlice";

const publicPaths = ["/login", "/register", "/"];

export default function AuthGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { isAuthenticated, loading, initialized, user } = useSelector(
    (state) => state.auth
  );
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (!initialized) {
        try {
          await dispatch(fetchUserDetails()).unwrap();
        } catch (error) {
          dispatch(setInitialized());
        }
      }
      setChecking(false);
    };

    checkAuth();
  }, [dispatch, initialized]);

  useEffect(() => {
    if (checking) return;

    const isPublicPath = publicPaths.includes(pathname);

    if (!isAuthenticated && !isPublicPath) {
      router.push("/login");
    }

    if (isAuthenticated && isPublicPath && pathname !== "/") {
      // Redirect based on role
      const role = user?.role;
      switch (role) {
        case "admin":
          router.push("/admin/dashboard");
          break;
        case "hr":
          router.push("/hr/dashboard");
          break;
        case "employee":
          router.push("/employee/dashboard");
          break;
        default:
          router.push("/dashboard");
      }
    }
  }, [checking, isAuthenticated, pathname, router, user]);

  if (checking || loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5f5f5",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            border: "4px solid #e0e0e0",
            borderTop: "4px solid #007bff",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        />
      </div>
    );
  }

  return <>{children}</>;
}
