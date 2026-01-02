import { UserSidebar } from "@/components/dashboard/UserSidebar"
import { UserNavbar } from "@/components/dashboard/UserNavbar"

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen w-full bg-muted/20">
      {/* 1. Sidebar Component (Hidden on Mobile, Animated on Desktop) */}
      <UserSidebar />

      {/* 2. Main Layout Column */}
      <div className="flex flex-1 flex-col">
        {/* 3. Top Navbar Component */}
        <UserNavbar />

        {/* 4. Main Page Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <div className="mx-auto max-w-6xl space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}