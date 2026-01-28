'use client'

import { useState } from 'react'
import { Menu, X, LayoutDashboard, UtensilsCrossed, ShoppingCart, TrendingUp, Settings, User } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: UtensilsCrossed, label: 'Recipes', href: '/dashboard/recipes' },
    { icon: TrendingUp, label: 'Nutrition', href: '/dashboard/nutrition' },
  ]

  return (
    <>
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          className="bg-background"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-sidebar border-r border-sidebar-border transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          } z-40`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-sidebar-border">
            <h2 className="text-xl font-bold text-sidebar-foreground">Meal Planner</h2>
          </div>

          <nav className="flex-1 flex flex-col gap-2 p-4">
            {menuItems.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                onClick={() => setIsOpen(false)}
              >
                <item.icon className="h-5 w-5 mr-3" />
                <span>{item.label}</span>
              </Button>
            ))}
          </nav>

          <div className="p-4 border-t border-sidebar-border flex flex-col gap-2">
            <Button
              variant="ghost"
              className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              onClick={() => setIsOpen(false)}
            >
              <div className="h-6 w-6 rounded-full bg-sidebar-accent flex items-center justify-center mr-3">
                <User className="h-4 w-4" />
              </div>
              <span>My Profile</span>
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              onClick={() => setIsOpen(false)}
            >
              <Settings className="h-5 w-5 mr-3" />
              <span>Settings</span>
            </Button>
          </div>
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
