"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  category: string
  image: string
  featured?: boolean
}

interface ProductsContextType {
  products: Product[]
  addProduct: (product: Omit<Product, 'id'>) => void
  removeProduct: (id: number) => void
  updateProduct: (id: number, product: Partial<Product>) => void
  getFeaturedProducts: () => Product[]
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined)

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Banana Prata", price: 4.99, originalPrice: 6.99, image: "/placeholder.svg?height=200&width=200", category: "Frutas", featured: true },
    { id: 2, name: "Maçã Gala", price: 7.99, image: "/placeholder.svg?height=200&width=200", category: "Frutas" },
    { id: 3, name: "Leite Integral 1L", price: 5.49, image: "/placeholder.svg?height=200&width=200", category: "Laticínios", featured: true },
    { id: 4, name: "Queijo Mussarela", price: 18.90, image: "/placeholder.svg?height=200&width=200", category: "Laticínios" },
    { id: 5, name: "Pão Francês", price: 8.99, originalPrice: 10.99, image: "/placeholder.svg?height=200&width=200", category: "Padaria", featured: true },
    { id: 6, name: "Croissant", price: 3.50, image: "/placeholder.svg?height=200&width=200", category: "Padaria" },
    { id: 7, name: "Arroz Branco 5kg", price: 22.90, image: "/placeholder.svg?height=200&width=200", category: "Grãos", featured: true },
    { id: 8, name: "Feijão Preto 1kg", price: 8.99, image: "/placeholder.svg?height=200&width=200", category: "Grãos" },
    { id: 9, name: "Frango Inteiro", price: 12.90, image: "/placeholder.svg?height=200&width=200", category: "Carnes" },
    { id: 10, name: "Carne Moída", price: 24.90, image: "/placeholder.svg?height=200&width=200", category: "Carnes" },
    { id: 11, name: "Detergente", price: 3.99, image: "/placeholder.svg?height=200&width=200", category: "Limpeza" },
    { id: 12, name: "Papel Higiênico", price: 15.90, image: "/placeholder.svg?height=200&width=200", category: "Limpeza" }
  ])

  const addProduct = (product: Omit<Product, 'id'>) => {
    setProducts(prev => [...prev, { ...product, id: Date.now() }])
  }

  const removeProduct = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  const updateProduct = (id: number, updatedProduct: Partial<Product>) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, ...updatedProduct } : p
    ))
  }

  const getFeaturedProducts = () => {
    return products.filter(p => p.featured)
  }

  return (
    <ProductsContext.Provider value={{
      products,
      addProduct,
      removeProduct,
      updateProduct,
      getFeaturedProducts
    }}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  const context = useContext(ProductsContext)
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductsProvider')
  }
  return context
}
