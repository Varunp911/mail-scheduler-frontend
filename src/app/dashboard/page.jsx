'use client'

import { useState, useMemo } from 'react'
import MealCalendar from '@/components/dashboard/MealCalendar'
import MealFilters from '@/components/dashboard/MealFilters'
import MealsGrid from '@/components/dashboard/MealsGrid'
import DashboardHero from '@/components/dashboard/DashboardHero'
import dummyData from './data.json'

export default function DashboardPage() {
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    sortBy: 'name',
  })

  const filteredMeals = useMemo(() => {
    return dummyData.meals
      .filter((meal) => {
        const matchesSearch = meal.name.toLowerCase().includes(filters.search.toLowerCase())
        const matchesCategory = filters.category === 'all' || meal.category === filters.category
        return matchesSearch && matchesCategory
      })
      .sort((a, b) => {
        if (filters.sortBy === 'name') {
          return a.name.localeCompare(b.name)
        } else if (filters.sortBy === 'calories') {
          return a.calories - b.calories
        }
        return 0
      })
  }, [filters])

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here is your meal planning overview
        </p>
      </div>

      <DashboardHero />

      <div className="grid gap-8 pt-8">
        <section className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Available Meals</h2>
            <MealFilters onFilterChange={setFilters} />
          </div>
          <MealsGrid meals={filteredMeals} />
        </section>

        <section className="space-y-4 pt-8">
          <h2 className="text-2xl font-bold text-foreground">Plan a Meal</h2>
          <MealCalendar mealPlan={dummyData.mealPlan} />
        </section>
      </div>
    </div>
  )
}

