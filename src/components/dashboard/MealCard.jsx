'use client'

import { Card } from '@/components/ui/card'

const categoryEmojis = {
  breakfast: '🥣',
  lunch: '🥗',
  dinner: '🍽️',
}

export default function MealCard({ meal }) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-all hover:scale-105 cursor-pointer p-0 gap-0 border-none shadow-none relative">
      <div className="h-28 bg-linear-to-br from-primary/20 to-accent/20 flex items-center justify-center text-5xl relative">
        <div className="absolute top-2 right-2 flex items-center justify-center p-0.5 border-2 rounded-sm bg-white shadow-sm" style={{ borderColor: meal.isVeg ? '#22c55e' : '#ef4444' }}>
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: meal.isVeg ? '#22c55e' : '#ef4444' }} />
        </div>

        {categoryEmojis[meal.category] || '🍲'}
      </div>

      <div className="px-3 py-2">
        <h3 className="font-semibold text-foreground truncate text-sm">{meal.name}</h3>
        <p className="text-xs text-muted-foreground capitalize">{meal.category}</p>
      </div>
    </Card>
  )
}
