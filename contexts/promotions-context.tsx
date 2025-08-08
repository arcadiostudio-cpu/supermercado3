"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface Promotion {
  id: number
  title: string
  description: string
  discount: number
  image: string
  active: boolean
  createdAt: string
  productIds: number[]
}

interface PromotionsContextType {
  promotions: Promotion[]
  addPromotion: (promotion: Omit<Promotion, 'id' | 'createdAt'>) => void
  removePromotion: (id: number) => void
  updatePromotion: (id: number, promotion: Partial<Promotion>) => void
  togglePromotionStatus: (id: number) => void
  getActivePromotions: () => Promotion[]
  getPromotionProducts: (promotionId: number) => number[]
}

const PromotionsContext = createContext<PromotionsContextType | undefined>(undefined)

export function PromotionsProvider({ children }: { children: ReactNode }) {
  const [promotions, setPromotions] = useState<Promotion[]>([
    {
      id: 1,
      title: "Frutas da Estação",
      description: "Até 40% OFF em frutas selecionadas",
      discount: 40,
      image: "/placeholder.svg?height=200&width=400",
      active: true,
      createdAt: "2024-01-10",
      productIds: [1, 2] // Banana Prata e Maçã Gala
    },
    {
      id: 2,
      title: "Combo Café da Manhã",
      description: "Pão + Leite + Manteiga por apenas R$ 15,90",
      discount: 25,
      image: "/placeholder.svg?height=200&width=400",
      active: true,
      createdAt: "2024-01-12",
      productIds: [3, 5] // Leite Integral e Pão Francês
    },
    {
      id: 3,
      title: "Semana da Limpeza",
      description: "Produtos de limpeza com desconto especial",
      discount: 30,
      image: "/placeholder.svg?height=200&width=400",
      active: false,
      createdAt: "2024-01-05",
      productIds: [11, 12] // Detergente e Papel Higiênico
    }
  ])

  const addPromotion = (promotion: Omit<Promotion, 'id' | 'createdAt'>) => {
    setPromotions(prev => [...prev, {
      ...promotion,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    }])
  }

  const removePromotion = (id: number) => {
    setPromotions(prev => prev.filter(p => p.id !== id))
  }

  const updatePromotion = (id: number, updatedPromotion: Partial<Promotion>) => {
    setPromotions(prev => prev.map(p => 
      p.id === id ? { ...p, ...updatedPromotion } : p
    ))
  }

  const togglePromotionStatus = (id: number) => {
    setPromotions(prev => prev.map(promo => 
      promo.id === id ? { ...promo, active: !promo.active } : promo
    ))
  }

  const getActivePromotions = () => {
    return promotions.filter(p => p.active)
  }

  const getPromotionProducts = (promotionId: number) => {
    const promotion = promotions.find(p => p.id === promotionId)
    return promotion ? promotion.productIds : []
  }

  return (
    <PromotionsContext.Provider value={{
      promotions,
      addPromotion,
      removePromotion,
      updatePromotion,
      togglePromotionStatus,
      getActivePromotions,
      getPromotionProducts
    }}>
      {children}
    </PromotionsContext.Provider>
  )
}

export function usePromotions() {
  const context = useContext(PromotionsContext)
  if (context === undefined) {
    throw new Error('usePromotions must be used within a PromotionsProvider')
  }
  return context
}
