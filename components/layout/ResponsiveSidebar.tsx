import Link from "next/link";
import { navItems } from "@/lib/data/mock";
export function ResponsiveSidebar() {
  return <aside className="hidden md:block w-64 border-r bg-white p-4">{navItems.map((n)=><Link className="block py-2 capitalize" key={n} href={`/${n}`}>{n.replace("-"," ")}</Link>)}</aside>;
}
