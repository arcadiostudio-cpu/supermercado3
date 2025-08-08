"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface Coupon {
  id: number
  code: string
  description: string
  type: 'percentage' | 'fixed'
  value: number
  minimumOrder: number
  maxUses: number
  currentUses: number
  active: boolean
  expiresAt: string
  createdAt: string
}

interface CouponsContextType {
  coupons: Coupon[]
  addCoupon: (coupon: Omit<Coupon, 'id' | 'createdAt' | 'currentUses'>) => void
  removeCoupon: (id: number) => void
  updateCoupon: (id: number, coupon: Partial<Coupon>) => void
  toggleCouponStatus: (id: number) => void
  validateCoupon: (code: string, orderTotal: number) => { valid: boolean; coupon?: Coupon; error?: string }
  applyCoupon: (code: string) => void
}

const CouponsContext = createContext<CouponsContextType | undefined>(undefined)

export function CouponsProvider({ children }: { children: ReactNode }) {
  const [coupons, setCoupons] = useState<Coupon[]>([
    {
      id: 1,
      code: "BEMVINDO10",
      description: "10% de desconto para novos clientes",
      type: "percentage",
      value: 10,
      minimumOrder: 50,
      maxUses: 100,
      currentUses: 15,
      active: true,
      expiresAt: "2024-12-31",
      createdAt: "2024-01-01"
    },
    {
      id: 2,
      code: "FRETE5",
      description: "R$ 5 de desconto na entrega",
      type: "fixed",
      value: 5,
      minimumOrder: 30,
      maxUses: 50,
      currentUses: 8,
      active: true,
      expiresAt: "2024-06-30",
      createdAt: "2024-01-15"
    }
  ])

  const addCoupon = (coupon: Omit<Coupon, 'id' | 'createdAt' | 'currentUses'>) => {
    setCoupons(prev => [...prev, {
      ...coupon,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      currentUses: 0
    }])
  }

  const removeCoupon = (id: number) => {
    setCoupons(prev => prev.filter(c => c.id !== id))
  }

  const updateCoupon = (id: number, updatedCoupon: Partial<Coupon>) => {
    setCoupons(prev => prev.map(c => 
      c.id === id ? { ...c, ...updatedCoupon } : c
    ))
  }

  const toggleCouponStatus = (id: number) => {
    setCoupons(prev => prev.map(coupon => 
      coupon.id === id ? { ...coupon, active: !coupon.active } : coupon
    ))
  }

  const validateCoupon = (code: string, orderTotal: number) => {
    const coupon = coupons.find(c => c.code.toLowerCase() === code.toLowerCase())
    
    if (!coupon) {
      return { valid: false, error: "Cupom não encontrado" }
    }
    
    if (!coupon.active) {
      return { valid: false, error: "Cupom inativo" }
    }
    
    if (coupon.currentUses >= coupon.maxUses) {
      return { valid: false, error: "Cupom esgotado" }
    }
    
    if (orderTotal < coupon.minimumOrder) {
      return { valid: false, error: `Pedido mínimo de R$ ${coupon.minimumOrder.toFixed(2)}` }
    }
    
    const now = new Date()
    const expiryDate = new Date(coupon.expiresAt)
    if (now > expiryDate) {
      return { valid: false, error: "Cupom expirado" }
    }
    
    return { valid: true, coupon }
  }

  const applyCoupon = (code: string) => {
    setCoupons(prev => prev.map(coupon => 
      coupon.code.toLowerCase() === code.toLowerCase() 
        ? { ...coupon, currentUses: coupon.currentUses + 1 }
        : coupon
    ))
  }

  return (
    <CouponsContext.Provider value={{
      coupons,
      addCoupon,
      removeCoupon,
      updateCoupon,
      toggleCouponStatus,
      validateCoupon,
      applyCoupon
    }}>
      {children}
    </CouponsContext.Provider>
  )
}

export function useCoupons() {
  const context = useContext(CouponsContext)
  if (context === undefined) {
    throw new Error('useCoupons must be used within a CouponsProvider')
  }
  return context
}
