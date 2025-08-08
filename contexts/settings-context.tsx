"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface StoreSettings {
  storeName: string
  openTime: string
  closeTime: string
  deliveryFee: number
  minimumOrder: number
  isOpen: boolean
  themeColor: string
  whatsappNumber: string
}

interface SettingsContextType {
  settings: StoreSettings
  updateSettings: (settings: Partial<StoreSettings>) => void
  isStoreOpen: () => boolean
  getThemeColors: () => { primary: string; secondary: string; accent: string }
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

const themeOptions = {
  blue: { primary: "blue-600", secondary: "blue-100", accent: "blue-500" },
  green: { primary: "green-600", secondary: "green-100", accent: "green-500" },
  purple: { primary: "purple-600", secondary: "purple-100", accent: "purple-500" },
  red: { primary: "red-600", secondary: "red-100", accent: "red-500" },
  orange: { primary: "orange-600", secondary: "orange-100", accent: "orange-500" },
  pink: { primary: "pink-600", secondary: "pink-100", accent: "pink-500" },
  indigo: { primary: "indigo-600", secondary: "indigo-100", accent: "indigo-500" },
  teal: { primary: "teal-600", secondary: "teal-100", accent: "teal-500" }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings>({
    storeName: "SuperFresh",
    openTime: "08:00",
    closeTime: "22:00",
    deliveryFee: 5.00,
    minimumOrder: 30.00,
    isOpen: true,
    themeColor: "blue",
    whatsappNumber: "5511999999999"
  })

  const updateSettings = (newSettings: Partial<StoreSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }))
  }

  const isStoreOpen = () => {
    if (!settings.isOpen) return false
    
    const now = new Date()
    const currentTime = now.getHours() * 60 + now.getMinutes()
    
    const [openHour, openMin] = settings.openTime.split(':').map(Number)
    const [closeHour, closeMin] = settings.closeTime.split(':').map(Number)
    
    const openTime = openHour * 60 + openMin
    const closeTime = closeHour * 60 + closeMin
    
    return currentTime >= openTime && currentTime <= closeTime
  }

  const getThemeColors = () => {
    return themeOptions[settings.themeColor] || themeOptions.blue
  }

  return (
    <SettingsContext.Provider value={{
      settings,
      updateSettings,
      isStoreOpen,
      getThemeColors
    }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return context
}
