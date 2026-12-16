import type { ReactNode } from "react";
import AdminIdleLogout from "./idle-logout";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AdminIdleLogout />
      {children}
    </>
  );
}
