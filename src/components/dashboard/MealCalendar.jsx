import { useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import '@/components/dashboard/styles/calendar.css'
import { Card } from '@/components/ui/card'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function MealCalendar({ mealPlan }) {
  const [value, setValue] = useState(new Date(2026, 0, 28))

  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const dateStr = `${year}-${month}-${day}`
      const meal = mealPlan[dateStr]

      if (meal) {
        return (
          <div className="mt-1 flex flex-col items-center gap-0.5 w-full">


          </div>
        )
      }
    }
    return null
  }

  const getMealForDate = (date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const dateStr = `${year}-${month}-${day}`
    return mealPlan[dateStr]
  }

  const plannedDays = Object.keys(mealPlan).sort().map(dt => {
    const [y, m, d] = dt.split('-').map(Number)
    return new Date(y, m - 1, d)
  })

  const currentIdx = plannedDays.findIndex(d => d.toDateString() === value.toDateString())

  const handlePrev = () => {
    if (currentIdx > 0) {
      setValue(plannedDays[currentIdx - 1])
    }
  }

  const handleNext = () => {
    if (currentIdx < plannedDays.length - 1) {
      setValue(plannedDays[currentIdx + 1])
    }
  }

  const meal = getMealForDate(value)

  return (
    <Card className="p-4 md:p-6 overflow-hidden">
      <div className="space-y-6">

        <div className="hidden md:block">
          <div className="premium-calendar">
            <Calendar
              onChange={setValue}
              value={value}
              tileContent={tileContent}
              tileClassName={({ date, view }) => {
                if (view === 'month' && date.getDay() === 0) {
                  return 'is-sunday'
                }
                return null
              }}
              className="border-none shadow-none"
            />
          </div>
        </div>

        <div className="hidden md:block border-t border-border pt-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
            Meals for {value.toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}
          </h3>
          {meal ? (
            <div className="grid grid-cols-3 gap-4">
              {['breakfast', 'lunch', 'dinner'].map((type) => {
                const item = meal[type]
                const labels = {
                  breakfast: 'Breakfast',
                  lunch: 'Lunch',
                  dinner: 'Dinner'
                }
                const icons = {
                  breakfast: 'bg-orange-500/10 text-orange-600',
                  lunch: 'bg-green-500/10 text-green-600',
                  dinner: 'bg-blue-500/10 text-blue-600'
                }
                return item ? (
                  <div key={type} className="p-3 bg-muted/30 rounded-xl border border-border/50 transition-all hover:border-primary/30">
                    <p className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full w-fit mb-2 ${icons[type]}`}>{labels[type]}</p>
                    <p className="text-sm font-bold text-foreground truncate">{item.name}</p>
                    <p className="text-[10px] font-medium text-muted-foreground">{item.calories} kcal</p>
                  </div>
                ) : null
              })}
            </div>
          ) : (
            <div className="p-8 text-center bg-muted/10 rounded-xl border border-dashed border-border group transition-colors hover:border-primary/30">
              <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors italic">Rest Day - Refuel and Recover</p>
            </div>
          )}
        </div>

        <div className="md:hidden space-y-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handlePrev}
              disabled={currentIdx <= 0}
              className="p-2 rounded-full border border-border bg-card text-foreground disabled:opacity-30"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="text-center">
              <h3 className="text-lg font-bold text-foreground">
                {value.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h3>
            </div>

            <button
              onClick={handleNext}
              disabled={currentIdx >= plannedDays.length - 1}
              className="p-2 rounded-full border border-border bg-card text-foreground disabled:opacity-30"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 space-y-4 shadow-sm transition-all">
            <div className="flex justify-between items-center border-b border-border/50 pb-3">
              <div className="flex items-center gap-3">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20">
                  {value.getDate()}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-foreground tracking-tight">
                    {value.toLocaleDateString('en-US', { month: 'long' })}
                  </span>
                </div>
              </div>
            </div>

            {meal ? (
              <div className="grid gap-3">
                {meal.breakfast && (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/60 border border-transparent">
                    <div>
                      <p className="text-[10px] font-black text-orange-600 uppercase tracking-tighter mb-0.5">Breakfast</p>
                      <p className="text-sm font-extrabold text-foreground">{meal.breakfast.name}</p>
                    </div>
                    <span className="text-sm font-black text-primary">{meal.breakfast.calories}</span>
                  </div>
                )}
                {meal.lunch && (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/60 border border-transparent">
                    <div>
                      <p className="text-[10px] font-black text-green-600 uppercase tracking-tighter mb-0.5">Lunch</p>
                      <p className="text-sm font-extrabold text-foreground">{meal.lunch.name}</p>
                    </div>
                    <span className="text-sm font-black text-primary">{meal.lunch.calories}</span>
                  </div>
                )}
                {meal.dinner && (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/60 border border-transparent">
                    <div>
                      <p className="text-[10px] font-black text-blue-600 uppercase tracking-tighter mb-0.5">Dinner</p>
                      <p className="text-sm font-extrabold text-foreground">{meal.dinner.name}</p>
                    </div>
                    <span className="text-sm font-black text-primary">{meal.dinner.calories}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-6 text-center bg-white/40 rounded-xl border border-dashed border-border">
                <p className="text-xs text-muted-foreground italic">Rest Day - Refuel and Recover</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
