import { Link } from "@tanstack/react-router";

export function Sidebar() {
  const links = [
    { href: "/", label: "Dashboard", icon: "tachometer" },
    { href: "/verify-single", label: "Verify Email", icon: "message-circle" },
    { href: "/verify-bulk", label: "Bulk Verify", icon: "upload" },
    { href: "/results", label: "Results", icon: "grid" },
    { href: "/settings", label: "Settings", icon: "gear" },
  ];

  return (
    <aside className="bg-white h-screen shadow-md border-r border-border w-64 p-4 flex flex-col items-center">
      {links.map((link) => (
        <Link
          key={link.href}
          to={link.href}
          className="w-full flex items-center justify-start rounded-md px-3 py-2 text-sm text-foreground hover:bg-accent/20 mb-2 transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </aside>
  );
}