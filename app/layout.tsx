import "./globals.css";
import { ReactNode } from "react";
import { ResponsiveSidebar } from "@/components/layout/ResponsiveSidebar";
import { MobileNav } from "@/components/layout/MobileNav";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen">
        <div className="flex">
          <ResponsiveSidebar />
          <main className="flex-1 p-4 md:p-8">{children}</main>
        </div>
        <MobileNav />
      </body>
    </html>
  );
}
