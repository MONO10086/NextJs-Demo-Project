"use client";

import { BarChart3, Package, Plus, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@stackframe/stack";

export default function Sidebar() {
  const pathname = usePathname();

  const navigation = [
    { name: "Dashboard", href: "/main/dashboard", icon: BarChart3 },
    { name: "Inventory", href: "/main/inventory", icon: Package },
    { name: "Add Product", href: "/main/add-product", icon: Plus },
    { name: "Settings", href: "/main/settings", icon: Settings },
  ];

  return (
    <div className="fixed left-0 top-0 bg-gray-900 text-white w-64 min-h-screen p-6 z-10 flex flex-col">
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-7 h-7 text-purple-400" />
          <span className="text-lg font-semibold">Inventory App</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        <div className="text-xs font-semibold text-gray-400 uppercase mb-2">
          Inventory
        </div>

        {navigation.map((item) => {
          const Icon = item.icon;

          // 当前路由高亮（支持子路由）
          const isActive =
            pathname === item.href ||
            pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 py-2 px-3 rounded-lg transition-colors
                ${
                  isActive
                    ? "bg-purple-100 text-gray-900"
                    : "text-gray-300 hover:bg-gray-800"
                }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="border-t border-gray-700 pt-4">
        <UserButton showUserInfo />
      </div>
    </div>
  );
}
