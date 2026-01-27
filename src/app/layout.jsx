import Sidebar from "@/components/dashboard/Sidebar"
import "./globals.css"

export const metadata = {
  title: "Meal Planner",
  description: "Plan meals manually or with AI",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}

