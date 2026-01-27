import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Sparkles,
  Calendar,
  ChefHat,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Zap,
  Users,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Landing page with hero, features, and CTAs
export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍽️</span>
              <span className="text-xl font-bold">Meal Planner</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32 lg:py-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Plan Your Meals
              <span className="block text-primary">Smarter, Not Harder</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
              Create personalized meal plans in minutes. Use AI to generate
              recipes, track your nutrition, and never wonder what is for
              dinner? again.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
              <Link href="/signup">
                <Button size="lg" className="text-base px-8">
                  Start Planning Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="text-base px-8">
                  Sign In
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything You Need to Plan Better Meals
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Powerful features to simplify your meal planning journey
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="p-3 rounded-lg bg-blue-500/10 w-fit mb-2">
                  <Sparkles className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle>AI-Powered Planning</CardTitle>
                <CardDescription>
                  Let AI create personalized meal plans based on your
                  preferences, dietary restrictions, and nutritional goals.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 2 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="p-3 rounded-lg bg-purple-500/10 w-fit mb-2">
                  <Calendar className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle>Weekly Calendar View</CardTitle>
                <CardDescription>
                  Visualize your entire week at a glance. Drag and drop meals,
                  reschedule easily, and stay organized.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 3 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="p-3 rounded-lg bg-green-500/10 w-fit mb-2">
                  <ChefHat className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle>Recipe Library</CardTitle>
                <CardDescription>
                  Access thousands of recipes. Save favorites, create custom
                  meals, and build your personal cookbook.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 4 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="p-3 rounded-lg bg-orange-500/10 w-fit mb-2">
                  <TrendingUp className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <CardTitle>Nutrition Tracking</CardTitle>
                <CardDescription>
                  Monitor your daily nutrition intake. Track calories, macros,
                  and vitamins to meet your health goals.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 5 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="p-3 rounded-lg bg-pink-500/10 w-fit mb-2">
                  <Zap className="h-6 w-6 text-pink-600 dark:text-pink-400" />
                </div>
                <CardTitle>Quick & Easy</CardTitle>
                <CardDescription>
                  Plan meals in minutes, not hours. Our intuitive interface
                  makes meal planning a breeze for everyone.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 6 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="p-3 rounded-lg bg-indigo-500/10 w-fit mb-2">
                  <Users className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <CardTitle>Family-Friendly</CardTitle>
                <CardDescription>
                  Plan meals for the whole family. Share plans, accommodate
                  preferences, and make everyone happy.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Sign Up Free</h3>
              <p className="text-muted-foreground">
                Create your account in seconds. No credit card required.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Set Preferences</h3>
              <p className="text-muted-foreground">
                Tell us about your dietary needs, favorite cuisines, and goals.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Start Planning</h3>
              <p className="text-muted-foreground">
                Generate your first meal plan with AI or create one manually.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 sm:py-24 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="mx-auto max-w-3xl border-2">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl sm:text-4xl">
                Ready to Transform Your Meal Planning?
              </CardTitle>
              <CardDescription className="text-base sm:text-lg mt-4">
                Join thousands of users who are already planning smarter meals.
                Start your free account today and experience the difference.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto text-base px-8">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-base px-8"
                >
                  Sign In
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <span className="text-xl">🍽️</span>
              <span className="font-semibold">Meal Planner</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Meal Planner. Made with ❤️ for better meal planning.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
