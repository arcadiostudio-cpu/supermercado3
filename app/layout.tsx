import type { Metadata } from "next"
import { Inter } from 'next/font/google'
import "./globals.css"
import { CartProvider } from "@/contexts/cart-context"
import { CategoriesProvider } from "@/contexts/categories-context"
import { ProductsProvider } from "@/contexts/products-context"
import { SettingsProvider } from "@/contexts/settings-context"
import { PromotionsProvider } from "@/contexts/promotions-context"
import { CouponsProvider } from "@/contexts/coupons-context"
import { NotificationsProvider } from "@/contexts/notifications-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SuperFresh Delivery",
  description: "Seu supermercado online de confiança",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <SettingsProvider>
          <ProductsProvider>
            <PromotionsProvider>
              <CouponsProvider>
                <NotificationsProvider>
                  <CategoriesProvider>
                    <CartProvider>
                      {children}
                    </CartProvider>
                  </CategoriesProvider>
                </NotificationsProvider>
              </CouponsProvider>
            </PromotionsProvider>
          </ProductsProvider>
        </SettingsProvider>
      </body>
    </html>
  )
}
