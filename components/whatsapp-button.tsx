"use client"

import { MessageCircle } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useSettings } from "@/contexts/settings-context"

export function WhatsAppButton() {
  const { settings, getThemeColors } = useSettings()
  const themeColors = getThemeColors()

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`Olá! Gostaria de fazer um pedido no ${settings.storeName} Delivery.`)
    const whatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${message}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={handleWhatsAppClick}
        className={`w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse hover:animate-none`}
        size="icon"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </Button>
      
      {/* Tooltip */}
      <div className="absolute bottom-16 right-0 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
        Fale conosco no WhatsApp
      </div>
    </div>
  )
}
