import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar, 
  Clock, 
  TrendingUp,
  ChefHat,
  ArrowRight,
  CheckCircle2,
  Circle
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Dashboard page with stats and recent meals
// TODO: Replace mock data with API calls
const stats = [
  { 
    icon: Calendar, 
    value: 7, 
    label: "Meals planned this week",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400"
  },
  { 
    icon: Clock, 
    value: 3, 
    label: "Upcoming meals",
    color: "bg-purple-500/10 text-purple-600 dark:text-purple-400"
  },
  { 
    icon: TrendingUp, 
    value: 12, 
    label: "AI-assisted plans",
    color: "bg-green-500/10 text-green-600 dark:text-green-400"
  },
]

const recentMeals = [
  { id: 1, name: "Grilled Salmon", date: "Today", type: "Dinner", status: "completed" },
  { id: 2, name: "Caesar Salad", date: "Today", type: "Lunch", status: "completed" },
  { id: 3, name: "Overnight Oats", date: "Tomorrow", type: "Breakfast", status: "planned" },
  { id: 4, name: "Chicken Stir Fry", date: "Tomorrow", type: "Dinner", status: "planned" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here is  your meal planning overview
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                    <div className="text-4xl font-bold">
                      {stat.value}
                    </div>
                  </div>
                  <div className={cn("p-3 rounded-lg", stat.color)}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Recent Meals Section */}
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-2xl">Recent Meals</CardTitle>
              <CardDescription>
                Your latest meal planning activity
              </CardDescription>
            </div>
            <Link href="/dashboard/planner">
              <Button variant="outline" size="sm" className="gap-2">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentMeals.map((meal) => (
              <div
                key={meal.id}
                className="flex items-start gap-4 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors group"
              >
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                  <ChefHat className="h-5 w-5 text-primary" />
                </div>
                
                <div className="flex-1 space-y-1.5 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-base group-hover:text-primary transition-colors">
                      {meal.name}
                    </h3>
                    {meal.status === "completed" ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm text-muted-foreground">
                      {meal.date} • {meal.type}
                    </p>
                    <Badge
                      variant={meal.status === "completed" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {meal.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

