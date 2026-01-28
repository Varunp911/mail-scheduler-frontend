'use client'

import MealCard from './MealCard'

export default function MealsGrid({ meals, onRemoveMeal }) {
  if (meals.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No meals found matching your criteria.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {meals.map((meal) => (
          <div key={meal.id}>
            <MealCard meal={meal} />
          </div>
        ))}
      </div>
    </div>
  )
}
