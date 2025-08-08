"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Eye, Package, Clock, CheckCircle, XCircle, Printer } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export default function AdminPedidosPage() {
  const router = useRouter()
  const [orders, setOrders] = useState([])
  const [selectedOrder, setSelectedOrder] = useState(null)

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("adminLoggedIn")
    if (!isLoggedIn) {
      router.push("/admin/login")
      return
    }

    // Simular carregamento de pedidos
    const mockOrders = [
      {
        id: 1001,
        customer: "João Silva",
        phone: "(11) 99999-9999",
        address: "Rua das Flores, 123 - Centro",
        status: "pending",
        total: 45.90,
        items: [
          { name: "Banana Prata", quantity: 2, price: 4.99 },
          { name: "Leite Integral", quantity: 1, price: 5.49 }
        ],
        createdAt: "2024-01-15 14:30",
        paymentMethod: "PIX"
      },
      {
        id: 1002,
        customer: "Maria Santos",
        phone: "(11) 88888-8888",
        address: "Av. Principal, 456 - Jardim",
        status: "preparing",
        total: 78.50,
        items: [
          { name: "Arroz 5kg", quantity: 1, price: 22.90 },
          { name: "Feijão 1kg", quantity: 2, price: 8.99 }
        ],
        createdAt: "2024-01-15 15:45",
        paymentMethod: "Cartão de Crédito"
      }
    ]
    setOrders(mockOrders)
  }, [router])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" />Pendente</Badge>
      case "preparing":
        return <Badge className="bg-yellow-500"><Package className="h-3 w-3 mr-1" />Preparando</Badge>
      case "delivered":
        return <Badge className="bg-green-500"><CheckCircle className="h-3 w-3 mr-1" />Entregue</Badge>
      case "cancelled":
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Cancelado</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const updateOrderStatus = (orderId: number, newStatus: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ))
  }

  const printThermalReceipt = (order) => {
    // Simular impressão térmica
    const receiptContent = `
================================
        SUPERFRESH DELIVERY
================================
Pedido: #${order.id}
Data: ${order.createdAt}
--------------------------------
Cliente: ${order.customer}
Telefone: ${order.phone}
Endereço: ${order.address}
--------------------------------
ITENS:
${order.items.map(item => 
  `${item.name} x${item.quantity} - R$ ${(item.price * item.quantity).toFixed(2)}`
).join('\n')}
--------------------------------
Subtotal: R$ ${(order.total - 5).toFixed(2)}
Taxa Entrega: R$ 5,00
TOTAL: R$ ${order.total.toFixed(2)}
--------------------------------
Pagamento: ${order.paymentMethod}
================================
    `
    
    // Criar uma nova janela para impressão
    const printWindow = window.open('', '_blank')
    printWindow.document.write(`
      <html>
        <head>
          <title>Pedido #${order.id}</title>
          <style>
            body { 
              font-family: 'Courier New', monospace; 
              font-size: 12px; 
              line-height: 1.2;
              margin: 0;
              padding: 10px;
              width: 300px;
            }
            pre { 
              white-space: pre-wrap; 
              margin: 0;
            }
          </style>
        </head>
        <body>
          <pre>${receiptContent}</pre>
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link href="/admin/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-blue-600 ml-4">Gerenciar Pedidos</h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Pedidos ({orders.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pedido</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">#{order.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{order.customer}</div>
                        <div className="text-sm text-gray-500">{order.phone}</div>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                    <TableCell className="font-bold text-blue-600">R$ {order.total.toFixed(2)}</TableCell>
                    <TableCell>{order.createdAt}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Detalhes do Pedido #{selectedOrder?.id}</DialogTitle>
                              <DialogDescription>
                                Informações completas do pedido
                              </DialogDescription>
                            </DialogHeader>
                            {selectedOrder && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-semibold mb-2">Cliente</h4>
                                    <p>{selectedOrder.customer}</p>
                                    <p className="text-sm text-gray-600">{selectedOrder.phone}</p>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-2">Endereço</h4>
                                    <p className="text-sm">{selectedOrder.address}</p>
                                  </div>
                                </div>
                                
                                <div>
                                  <h4 className="font-semibold mb-2">Itens do Pedido</h4>
                                  <div className="space-y-2">
                                    {selectedOrder.items.map((item, index) => (
                                      <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                        <span>{item.name} x{item.quantity}</span>
                                        <span className="font-medium">R$ {(item.price * item.quantity).toFixed(2)}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t">
                                  <div>
                                    <p><strong>Pagamento:</strong> {selectedOrder.paymentMethod}</p>
                                    <p><strong>Data:</strong> {selectedOrder.createdAt}</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-lg font-bold">Total: R$ {selectedOrder.total.toFixed(2)}</p>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-semibold mb-2">Atualizar Status</h4>
                                  <Select 
                                    value={selectedOrder.status} 
                                    onValueChange={(value) => updateOrderStatus(selectedOrder.id, value)}
                                  >
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="pending">Pendente</SelectItem>
                                      <SelectItem value="preparing">Preparando</SelectItem>
                                      <SelectItem value="delivered">Entregue</SelectItem>
                                      <SelectItem value="cancelled">Cancelado</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>

                                <Button 
                                  onClick={() => printThermalReceipt(selectedOrder)}
                                  className="w-full"
                                  variant="outline"
                                >
                                  <Printer className="h-4 w-4 mr-2" />
                                  Imprimir Comprovante
                                </Button>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => printThermalReceipt(order)}
                        >
                          <Printer className="h-4 w-4" />
                        </Button>
                        
                        <Select 
                          value={order.status} 
                          onValueChange={(value) => updateOrderStatus(order.id, value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pendente</SelectItem>
                            <SelectItem value="preparing">Preparando</SelectItem>
                            <SelectItem value="delivered">Entregue</SelectItem>
                            <SelectItem value="cancelled">Cancelado</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
