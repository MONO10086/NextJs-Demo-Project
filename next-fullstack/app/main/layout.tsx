// app/(dashboard)/layout.tsx
import Sidebar from "../components/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <main className="ml-64 p-8 flex-1">
        {children}
      </main>
    </div>
  );
}