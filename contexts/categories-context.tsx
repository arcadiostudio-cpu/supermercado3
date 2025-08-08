"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface Category {
  id: number
  name: string
  icon: string
  color: string
}

interface CategoriesContextType {
  categories: Category[]
  addCategory: (category: Omit<Category, 'id'>) => void
  removeCategory: (id: number) => void
  updateCategory: (id: number, category: Partial<Category>) => void
}

const CategoriesContext = createContext<CategoriesContextType | undefined>(undefined)

export function CategoriesProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([
    { id: 1, name: "Frutas", icon: "🍎", color: "bg-red-100" },
    { id: 2, name: "Laticínios", icon: "🥛", color: "bg-blue-100" },
    { id: 3, name: "Padaria", icon: "🍞", color: "bg-yellow-100" },
    { id: 4, name: "Grãos", icon: "🌾", color: "bg-amber-100" },
    { id: 5, name: "Carnes", icon: "🥩", color: "bg-red-200" },
    { id: 6, name: "Limpeza", icon: "🧽", color: "bg-green-100" }
  ])

  const addCategory = (category: Omit<Category, 'id'>) => {
    setCategories(prev => [...prev, { ...category, id: Date.now() }])
  }

  const removeCategory = (id: number) => {
    setCategories(prev => prev.filter(cat => cat.id !== id))
  }

  const updateCategory = (id: number, updatedCategory: Partial<Category>) => {
    setCategories(prev => prev.map(cat => 
      cat.id === id ? { ...cat, ...updatedCategory } : cat
    ))
  }

  return (
    <CategoriesContext.Provider value={{
      categories,
      addCategory,
      removeCategory,
      updateCategory
    }}>
      {children}
    </CategoriesContext.Provider>
  )
}

export function useCategories() {
  const context = useContext(CategoriesContext)
  if (context === undefined) {
    throw new Error('useCategories must be used within a CategoriesProvider')
  }
  return context
}
