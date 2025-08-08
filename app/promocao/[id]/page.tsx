"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ShoppingCart, Percent } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/contexts/cart-context"
import { useProducts } from "@/contexts/products-context"
import { usePromotions } from "@/contexts/promotions-context"
import { useSettings } from "@/contexts/settings-context"

export default function PromocaoPage() {
  const params = useParams()
  const promotionId = parseInt(params.id as string)
  
  const { addToCart, cartItems } = useCart()
  const { products } = useProducts()
  const { promotions, getPromotionProducts } = usePromotions()
  const { isStoreOpen } = useSettings()
  
  const [promotion, setPromotion] = useState(null)
  const [promotionProducts, setPromotionProducts] = useState([])

  const storeOpen = isStoreOpen()
  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  useEffect(() => {
    const currentPromotion = promotions.find(p => p.id === promotionId)
    setPromotion(currentPromotion)

    if (currentPromotion) {
      const productIds = getPromotionProducts(promotionId)
      const filteredProducts = products.filter(p => productIds.includes(p.id))
      setPromotionProducts(filteredProducts)
    }
  }, [promotionId, promotions, products, getPromotionProducts])

  if (!promotion) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Promoção não encontrada</h2>
          <Link href="/">
            <Button>Voltar ao Início</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Voltar</span>
                </Button>
              </Link>
              <h1 className="text-lg sm:text-xl font-bold text-blue-600 ml-2 sm:ml-4">
                <Percent className="h-5 w-5 inline mr-2" />
                {promotion.title}
              </h1>
            </div>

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
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Banner da Promoção */}
        <Card className="mb-8 overflow-hidden">
          <div className="relative h-64">
            <Image
              src={promotion.image || "/placeholder.svg"}
              alt={promotion.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-3xl font-bold mb-2">{promotion.title}</h2>
                <p className="text-xl mb-4">{promotion.description}</p>
                <Badge className="bg-red-500 text-lg px-4 py-2">
                  Até {promotion.discount}% OFF
                </Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Produtos da Promoção */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold mb-4">
            Produtos em Promoção ({promotionProducts.length})
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6">
          {promotionProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
                <Badge className="absolute top-2 left-2 bg-red-500">
                  -{promotion.discount}%
                </Badge>
              </div>
              <CardContent className="p-4">
                <Badge variant="secondary" className="mb-2">{product.category}</Badge>
                <h3 className="font-semibold mb-2">{product.name}</h3>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-lg font-bold text-blue-600">
                      R$ {(product.price * (1 - promotion.discount / 100)).toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-500 line-through ml-2">
                      R$ {product.price.toFixed(2)}
                    </span>
                  </div>
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price * (1 - promotion.discount / 100),
                    image: product.image
                  })}
                  disabled={!storeOpen}
                >
                  {storeOpen ? "Adicionar ao Carrinho" : "Supermercado Fechado"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {promotionProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Nenhum produto encontrado nesta promoção</p>
          </div>
        )}
      </div>
    </div>
  )
}
