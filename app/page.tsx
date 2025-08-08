"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ShoppingCart, Star, Truck, Clock, Shield, XCircle, Code, Instagram } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { useCart } from "@/contexts/cart-context"
import { useProducts } from "@/contexts/products-context"
import { useSettings } from "@/contexts/settings-context"
import { usePromotions } from "@/contexts/promotions-context"

export default function HomePage() {
  const { cartItems, addToCart } = useCart()
  const { getFeaturedProducts } = useProducts()
  const { settings, isStoreOpen, getThemeColors } = useSettings()
  const { getActivePromotions } = usePromotions()

  const featuredProducts = getFeaturedProducts()
  const activePromotions = getActivePromotions()
  const storeOpen = isStoreOpen()
  const themeColors = getThemeColors()

  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center">
              <h1 className={`text-xl sm:text-2xl font-bold text-${themeColors.primary}`}>{settings.storeName}</h1>
              <span className="ml-2 text-xs sm:text-sm text-gray-500">Delivery</span>
            </div>
            
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <Input placeholder="Buscar produtos..." className="w-full" />
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <Link href="/carrinho">
                <Button variant="outline" size="sm" className="relative">
                  <ShoppingCart className="h-4 w-4" />
                  {cartItemsCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                      {cartItemsCount}
                    </Badge>
                  )}
                </Button>
              </Link>
              <Link href="/admin/login">
                <Button variant="ghost" size="sm" className="text-xs sm:text-sm">Admin</Button>
              </Link>
            </div>
          </div>
          
          {/* Busca mobile */}
          <div className="md:hidden pb-3">
            <Input placeholder="Buscar produtos..." className="w-full" />
          </div>
        </div>
      </header>

      {/* Status do Supermercado - Só aparece quando fechado */}
      {!storeOpen && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 mx-4 mt-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <XCircle className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">
                <strong>Supermercado Fechado</strong> - Funcionamos das {settings.openTime} às {settings.closeTime}
              </p>
              <p className="text-xs text-red-600 mt-1">
                Pedido mínimo: R$ {settings.minimumOrder.toFixed(2)} | Taxa de entrega: R$ {settings.deliveryFee.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className={`bg-gradient-to-r from-${themeColors.primary} to-${themeColors.accent} text-white py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Delivery do Supermercado</h2>
            <p className="text-xl mb-8">Produtos frescos entregues na sua porta em até 2 horas</p>
            {storeOpen && (
              <div className="bg-green-100 text-green-800 rounded-lg p-3 mb-6 inline-block">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  <span className="text-sm font-medium">
                    Aberto até às {settings.closeTime} | Pedido mínimo: R$ {settings.minimumOrder.toFixed(2)}
                  </span>
                </div>
              </div>
            )}
            <div>
              <Link href="/produtos">
                <Button size="lg" className="bg-white text-gray-800 hover:bg-gray-100" disabled={!storeOpen}>
                  {storeOpen ? "Começar a Comprar" : "Supermercado Fechado"}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-6">Compre por Categoria</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: "Frutas", icon: "🍎", color: "bg-red-100" },
              { name: "Laticínios", icon: "🥛", color: "bg-blue-100" },
              { name: "Padaria", icon: "🍞", color: "bg-yellow-100" },
              { name: "Grãos", icon: "🌾", color: "bg-amber-100" },
              { name: "Carnes", icon: "🥩", color: "bg-red-200" },
              { name: "Limpeza", icon: "🧽", color: "bg-green-100" }
            ].map((category) => (
              <Link key={category.name} href={`/produtos?categoria=${category.name}`}>
                <div className={`${category.color} rounded-lg p-4 text-center hover:shadow-md transition-shadow cursor-pointer`}>
                  <div className="text-2xl sm:text-3xl mb-2">{category.icon}</div>
                  <p className="text-xs sm:text-sm font-medium text-gray-700">{category.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center">
              <Truck className={`h-12 w-12 text-${themeColors.primary} mx-auto mb-4`} />
              <h3 className="text-lg font-semibold mb-2">Entrega Rápida</h3>
              <p className="text-gray-600">Receba seus produtos em até 2 horas</p>
            </div>
            <div className="text-center">
              <Shield className={`h-12 w-12 text-${themeColors.primary} mx-auto mb-4`} />
              <h3 className="text-lg font-semibold mb-2">Produtos Frescos</h3>
              <p className="text-gray-600">Garantia de qualidade e frescor</p>
            </div>
            <div className="text-center">
              <Clock className={`h-12 w-12 text-${themeColors.primary} mx-auto mb-4`} />
              <h3 className="text-lg font-semibold mb-2">Horário Flexível</h3>
              <p className="text-gray-600">Funcionamos das {settings.openTime} às {settings.closeTime}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Promoções */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Promoções Especiais</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activePromotions.map((promo) => (
              <Card key={promo.id} className="overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={promo.image || "/placeholder.svg"}
                    alt={promo.title}
                    fill
                    className="object-cover"
                  />
                  <Badge className="absolute top-2 right-2 bg-red-500">
                    -{promo.discount}%
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{promo.title}</h3>
                  <p className="text-gray-600 mb-4">{promo.description}</p>
                  <Link href={`/promocao/${promo.id}`}>
                    <Button className="w-full">Ver Produtos em Promoção</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos em Destaque */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Produtos em Destaque</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  {product.originalPrice && (
                    <Badge className="absolute top-2 left-2 bg-red-500">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <Badge variant="secondary" className="mb-2">{product.category}</Badge>
                  <h3 className="font-semibold mb-2">{product.name}</h3>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className={`text-lg font-bold text-${themeColors.primary}`}>R$ {product.price.toFixed(2)}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through ml-2">
                          R$ {product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button 
                    className="w-full" 
                    onClick={() => addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image
                    })}
                    disabled={!storeOpen}
                  >
                    {storeOpen ? "Adicionar" : "Supermercado Fechado"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/produtos">
              <Button variant="outline" size="lg" disabled={!storeOpen}>
                {storeOpen ? "Ver Todos os Produtos" : "Supermercado Fechado"}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-xl font-bold mb-4">{settings.storeName} Delivery</h3>
            <p className="text-gray-400 mb-4">Seu supermercado online de confiança</p>
            <p className="text-sm text-gray-500">© 2024 {settings.storeName}. Todos os direitos reservados.</p>
            
            {/* Créditos do Desenvolvedor - Mais bonito */}
            <div className="mt-6 pt-6 border-t border-gray-700">
              <div className="flex items-center justify-center space-x-4">
                <div className="flex items-center space-x-2 bg-gray-700 px-4 py-2 rounded-lg leading-3">
                  <Code className="h-4 w-4 text-blue-400" />
                  <span className="text-sm text-gray-300 leading-3">Desenvolvido por</span>
                  <span className="font-semibold text-white leading-3">Andre Nasc</span>
                </div>
                <a 
                  href="https://instagram.com/andre.nassc" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-2 rounded-lg hover:from-pink-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 leading-3"
                >
                  <Instagram className="h-4 w-4 text-white" />
                  <span className="text-sm font-medium text-white leading-4">@andre.nassc</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
