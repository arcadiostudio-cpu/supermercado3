"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { BarChart3, Package, ShoppingCart, Users, TrendingUp, LogOut, Palette, Settings, Bell, Tag, Gift, Clock, DollarSign } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useNotifications } from "@/contexts/notifications-context"
import { useSettings } from "@/contexts/settings-context"
import { createClient as createClientServer } from "@/lib/supabase/server"
import { createClient as createClientClient } from "@/lib/supabase/client"

export default function AdminDashboard() {
  const router = useRouter()
  const { notifications, getUnreadCount, markAsRead } = useNotifications()
  const { settings } = useSettings()
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalRevenue: 0
  })

  useEffect(() => {
    async function checkAuth() {
      const supabase = createClientClient()
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push("/admin/login")
      }
    }
    checkAuth()

    // Simular carregamento de estatísticas
    setStats({
      totalProducts: 156,
      totalOrders: 89,
      totalCustomers: 234,
      totalRevenue: 15420.50
    })
  }, [router])

  const handleLogout = async () => {
    const supabase = createClientClient()
    await supabase.auth.signOut()
    router.push("/admin/login")
  }

  const unreadCount = getUnreadCount()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Package className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                    {settings.storeName}
                  </h1>
                  <p className="text-sm text-gray-500">Painel Administrativo</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Notificações */}
              <div className="relative">
                <Button variant="outline" size="sm" className="relative">
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500">
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </div>
              
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                  Ver Loja
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout} className="text-red-600 hover:text-red-700">
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Notificações Recentes */}
        {unreadCount > 0 && (
          <Card className="mb-8 border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-800">
                <Bell className="h-5 w-5 mr-2" />
                Notificações Recentes ({unreadCount})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifications.filter(n => !n.read).slice(0, 3).map((notification) => (
                  <div 
                    key={notification.id} 
                    className="flex items-center justify-between p-3 bg-white rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-50"
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-blue-900">{notification.title}</p>
                        <p className="text-sm text-blue-700">{notification.message}</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      {notification.type === 'order' ? 'Pedido' : 'Sistema'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Produtos</CardTitle>
              <Package className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalProducts}</div>
              <p className="text-xs text-blue-100">+12% desde o mês passado</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pedidos</CardTitle>
              <ShoppingCart className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalOrders}</div>
              <p className="text-xs text-green-100">+8% desde o mês passado</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clientes</CardTitle>
              <Users className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCustomers}</div>
              <p className="text-xs text-purple-100">+15% desde o mês passado</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
              <TrendingUp className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ {stats.totalRevenue.toFixed(2)}</div>
              <p className="text-xs text-orange-100">+20% desde o mês passado</p>
            </CardContent>
          </Card>
        </div>

        {/* Menu de Navegação */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/admin/produtos">
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white hover:scale-105">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-500 rounded-lg flex items-center justify-center mb-4">
                  <Package className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-gray-800">Gerenciar Produtos</CardTitle>
                <CardDescription className="text-gray-600">
                  Adicionar, editar e remover produtos do catálogo
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/admin/pedidos">
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white hover:scale-105">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                  <ShoppingCart className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-gray-800">Gerenciar Pedidos</CardTitle>
                <CardDescription className="text-gray-600">
                  Visualizar e gerenciar pedidos dos clientes
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/admin/promocoes">
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white hover:scale-105">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-purple-500 rounded-lg flex items-center justify-center mb-4">
                  <Gift className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-gray-800">Promoções</CardTitle>
                <CardDescription className="text-gray-600">
                  Criar e gerenciar promoções e ofertas especiais
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/admin/cupons">
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white hover:scale-105">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-pink-500 rounded-lg flex items-center justify-center mb-4">
                  <Tag className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-gray-800">Cupons de Desconto</CardTitle>
                <CardDescription className="text-gray-600">
                  Criar e gerenciar cupons de desconto para clientes
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/admin/configuracoes">
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white hover:scale-105">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-indigo-500 rounded-lg flex items-center justify-center mb-4">
                  <Settings className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-gray-800">Configurações</CardTitle>
                <CardDescription className="text-gray-600">
                  Definir horários, valores de entrega e configurações gerais
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/admin/categorias">
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white hover:scale-105">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <Palette className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-gray-800">Gerenciar Categorias</CardTitle>
                <CardDescription className="text-gray-600">
                  Adicionar, editar e organizar categorias de produtos
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
