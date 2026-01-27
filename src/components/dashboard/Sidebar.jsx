"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { 
  LayoutDashboard, 
  Calendar, 
  Sparkles, 
  User, 
  LogOut,
  Menu,
  X 
} from "lucide-react"
import { cn } from "@/lib/utils"

// Responsive sidebar with mobile hamburger menu
export default function Sidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/planner", label: "Meal Planner", icon: Calendar },
    { href: "/dashboard/ai-meal", label: "AI Meal Plan", icon: Sparkles },
    { href: "/dashboard/profile", label: "Profile", icon: User },
  ]

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={toggleMobileMenu}
        className="fixed top-4 left-4 z-50 lg:hidden p-2.5 rounded-lg bg-background border shadow-md hover:shadow-lg hover:bg-accent transition-all"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Menu className="h-5 w-5" />
        )}
      </button>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleMobileMenu}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-40",
          "w-64 border-r bg-background",
          "p-4 flex flex-col",
          "transition-transform duration-300 ease-in-out",
          "transform -translate-x-full lg:translate-x-0",
          isMobileMenuOpen && "translate-x-0"
        )}
      >

        {/* Navigation */}
        <nav className="space-y-1 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
              >
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-10",
                    isActive && "bg-accent font-medium shadow-sm",
                    !isActive && "hover:bg-accent/50"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            )
          })}
        </nav>

        <Separator className="my-6" />

        {/* Logout Button */}
        <Button
          variant="destructive"
          className="w-full gap-2"
          onClick={handleLinkClick}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </aside>
    </>
  )
}
