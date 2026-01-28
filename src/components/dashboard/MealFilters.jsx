'use client'

import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Search, Filter, ArrowUpDown } from 'lucide-react'

export default function MealFilters({ onFilterChange }) {
  const handleSearchChange = (e) => {
    onFilterChange((prev) => ({
      ...prev,
      search: e.target.value,
    }))
  }

  const handleCategoryChange = (value) => {
    onFilterChange((prev) => ({
      ...prev,
      category: value,
    }))
  }

  const handleSortChange = (value) => {
    onFilterChange((prev) => ({
      ...prev,
      sortBy: value,
    }))
  }

  const handleReset = () => {
    onFilterChange({
      search: '',
      category: 'all',
      sortBy: 'name',
    })
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search meals..."
            onChange={handleSearchChange}
            className="pl-10 w-full"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto lg:shrink-0 lg:ml-auto justify-start lg:justify-end">
          <Select defaultValue="all" onValueChange={handleCategoryChange}>
            <SelectTrigger className="w-45">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="breakfast">Breakfast</SelectItem>
              <SelectItem value="lunch">Lunch</SelectItem>
              <SelectItem value="dinner">Dinner</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="name" onValueChange={handleSortChange}>
            <SelectTrigger className="w-45">
              <ArrowUpDown className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Sort by Name</SelectItem>
              <SelectItem value="calories">Sort by Calories</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            onClick={handleReset}
            className="bg-transparent whitespace-nowrap"
          >
            Reset Filters
          </Button>
        </div>
      </div>
    </div>
  )
}
