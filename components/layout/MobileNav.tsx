"use client";
import Link from "next/link";
export function MobileNav() {
  return <div className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t p-2 flex justify-around text-xs"><Link href="/dashboard">Dashboard</Link><Link href="/contacts">Contacto</Link><Link href="/follow-ups">Follow-up</Link></div>;
}
