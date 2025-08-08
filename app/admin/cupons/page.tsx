"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Plus, Edit, Trash2, Tag, Percent, DollarSign, Calendar, Users } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { useCoupons } from "@/contexts/coupons-context"

export default function AdminCuponsPage() {
  const router = useRouter()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingCoupon, setEditingCoupon] = useState(null)
  const [newCoupon, setNewCoupon] = useState({
    code: "",
    description: "",
    type: "percentage",
    value: "",
    minimumOrder: "",
    maxUses: "",
    expiresAt: "",
    active: true
  })

  const { coupons, addCoupon, removeCoupon, updateCoupon, toggleCouponStatus } = useCoupons()

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("adminLoggedIn")
    if (!isLoggedIn) {
      router.push("/admin/login")
      return
    }
  }, [router])

  const handleAddCoupon = () => {
    if (newCoupon.code && newCoupon.description && newCoupon.value && newCoupon.minimumOrder && newCoupon.maxUses && newCoupon.expiresAt) {
      addCoupon({
        code: newCoupon.code.toUpperCase(),
        description: newCoupon.description,
        type: newCoupon.type as 'percentage' | 'fixed',
        value: parseFloat(newCoupon.value),
        minimumOrder: parseFloat(newCoupon.minimumOrder),
        maxUses: parseInt(newCoupon.maxUses),
        expiresAt: newCoupon.expiresAt,
        active: newCoupon.active
      })
      resetForm()
      setIsAddDialogOpen(false)
    }
  }

  const handleEditCoupon = (coupon) => {
    setEditingCoupon(coupon)
    setNewCoupon({
      code: coupon.code,
      description: coupon.description,
      type: coupon.type,
      value: coupon.value.toString(),
      minimumOrder: coupon.minimumOrder.toString(),
      maxUses: coupon.maxUses.toString(),
      expiresAt: coupon.expiresAt,
      active: coupon.active
    })
    setIsEditDialogOpen(true)
  }

  const handleUpdateCoupon = () => {
    if (editingCoupon && newCoupon.code && newCoupon.description && newCoupon.value && newCoupon.minimumOrder && newCoupon.maxUses && newCoupon.expiresAt) {
      updateCoupon(editingCoupon.id, {
        code: newCoupon.code.toUpperCase(),
        description: newCoupon.description,
        type: newCoupon.type as 'percentage' | 'fixed',
        value: parseFloat(newCoupon.value),
        minimumOrder: parseFloat(newCoupon.minimumOrder),
        maxUses: parseInt(newCoupon.maxUses),
        expiresAt: newCoupon.expiresAt,
        active: newCoupon.active
      })
      resetForm()
      setEditingCoupon(null)
      setIsEditDialogOpen(false)
    }
  }

  const handleDeleteCoupon = (id: number) => {
    if (confirm("Tem certeza que deseja excluir este cupom?")) {
      removeCoupon(id)
    }
  }

  const resetForm = () => {
    setNewCoupon({
      code: "",
      description: "",
      type: "percentage",
      value: "",
      minimumOrder: "",
      maxUses: "",
      expiresAt: "",
      active: true
    })
    setEditingCoupon(null)
  }

  const isExpired = (expiresAt: string) => {
    return new Date() > new Date(expiresAt)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100">
      <header className="bg-white shadow-lg border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/admin/dashboard">
                <Button variant="ghost" size="sm" className="text-pink-600 hover:text-pink-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Dashboard
                </Button>
              </Link>
              <div className="flex items-center space-x-3 ml-4">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Tag className="h-4 w-4 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Gerenciar Cupons
                </h1>
              </div>
            </div>
            
            <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
              setIsAddDialogOpen(open)
              if (!open) resetForm()
            }}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Cupom
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Criar Novo Cupom</DialogTitle>
                  <DialogDescription>
                    Preencha as informações do cupom de desconto
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="code">Código do Cupom</Label>
                    <Input
                      id="code"
                      value={newCoupon.code}
                      onChange={(e) => setNewCoupon(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                      placeholder="Ex: BEMVINDO10"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Descrição</Label>
                    <Textarea
                      id="description"
                      value={newCoupon.description}
                      onChange={(e) => setNewCoupon(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Descreva o cupom..."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="type">Tipo de Desconto</Label>
                      <Select value={newCoupon.type} onValueChange={(value) => setNewCoupon(prev => ({ ...prev, type: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="percentage">Porcentagem (%)</SelectItem>
                          <SelectItem value="fixed">Valor Fixo (R$)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="value">
                        Valor {newCoupon.type === 'percentage' ? '(%)' : '(R$)'}
                      </Label>
                      <Input
                        id="value"
                        type="number"
                        step="0.01"
                        value={newCoupon.value}
                        onChange={(e) => setNewCoupon(prev => ({ ...prev, value: e.target.value }))}
                        placeholder={newCoupon.type === 'percentage' ? '10' : '5.00'}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="minimumOrder">Pedido Mínimo (R$)</Label>
                      <Input
                        id="minimumOrder"
                        type="number"
                        step="0.01"
                        value={newCoupon.minimumOrder}
                        onChange={(e) => setNewCoupon(prev => ({ ...prev, minimumOrder: e.target.value }))}
                        placeholder="50.00"
                      />
                    </div>
                    <div>
                      <Label htmlFor="maxUses">Máximo de Usos</Label>
                      <Input
                        id="maxUses"
                        type="number"
                        value={newCoupon.maxUses}
                        onChange={(e) => setNewCoupon(prev => ({ ...prev, maxUses: e.target.value }))}
                        placeholder="100"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="expiresAt">Data de Expiração</Label>
                    <Input
                      id="expiresAt"
                      type="date"
                      value={newCoupon.expiresAt}
                      onChange={(e) => setNewCoupon(prev => ({ ...prev, expiresAt: e.target.value }))}
                    />
                  </div>
                  <Button onClick={handleAddCoupon} className="w-full">
                    Criar Cupom
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Dialog de Edição */}
            <Dialog open={isEditDialogOpen} onOpenChange={(open) => {
              setIsEditDialogOpen(open)
              if (!open) resetForm()
            }}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Editar Cupom</DialogTitle>
                  <DialogDescription>
                    Atualize as informações do cupom
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="edit-code">Código do Cupom</Label>
                    <Input
                      id="edit-code"
                      value={newCoupon.code}
                      onChange={(e) => setNewCoupon(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                      placeholder="Ex: BEMVINDO10"
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-description">Descrição</Label>
                    <Textarea
                      id="edit-description"
                      value={newCoupon.description}
                      onChange={(e) => setNewCoupon(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Descreva o cupom..."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="edit-type">Tipo de Desconto</Label>
                      <Select value={newCoupon.type} onValueChange={(value) => setNewCoupon(prev => ({ ...prev, type: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="percentage">Porcentagem (%)</SelectItem>
                          <SelectItem value="fixed">Valor Fixo (R$)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="edit-value">
                        Valor {newCoupon.type === 'percentage' ? '(%)' : '(R$)'}
                      </Label>
                      <Input
                        id="edit-value"
                        type="number"
                        step="0.01"
                        value={newCoupon.value}
                        onChange={(e) => setNewCoupon(prev => ({ ...prev, value: e.target.value }))}
                        placeholder={newCoupon.type === 'percentage' ? '10' : '5.00'}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="edit-minimumOrder">Pedido Mínimo (R$)</Label>
                      <Input
                        id="edit-minimumOrder"
                        type="number"
                        step="0.01"
                        value={newCoupon.minimumOrder}
                        onChange={(e) => setNewCoupon(prev => ({ ...prev, minimumOrder: e.target.value }))}
                        placeholder="50.00"
                      />
                    </div>
                    <div>
                      <Label htmlFor="edit-maxUses">Máximo de Usos</Label>
                      <Input
                        id="edit-maxUses"
                        type="number"
                        value={newCoupon.maxUses}
                        onChange={(e) => setNewCoupon(prev => ({ ...prev, maxUses: e.target.value }))}
                        placeholder="100"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="edit-expiresAt">Data de Expiração</Label>
                    <Input
                      id="edit-expiresAt"
                      type="date"
                      value={newCoupon.expiresAt}
                      onChange={(e) => setNewCoupon(prev => ({ ...prev, expiresAt: e.target.value }))}
                    />
                  </div>
                  <Button onClick={handleUpdateCoupon} className="w-full">
                    Atualizar Cupom
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center text-gray-800">
              <Tag className="h-5 w-5 mr-2" />
              Cupons de Desconto ({coupons.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Código</TableHead>
                  <TableHead>Descrição</TableHead>
                  <TableHead>Desconto</TableHead>
                  <TableHead>Pedido Mín.</TableHead>
                  <TableHead>Usos</TableHead>
                  <TableHead>Expira em</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {coupons.map((coupon) => (
                  <TableRow key={coupon.id}>
                    <TableCell>
                      <Badge variant="outline" className="font-mono font-bold">
                        {coupon.code}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{coupon.description}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={coupon.type === 'percentage' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                        {coupon.type === 'percentage' ? (
                          <><Percent className="h-3 w-3 mr-1" />{coupon.value}%</>
                        ) : (
                          <><DollarSign className="h-3 w-3 mr-1" />R$ {coupon.value.toFixed(2)}</>
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell>R$ {coupon.minimumOrder.toFixed(2)}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3 text-gray-500" />
                        <span>{coupon.currentUses}/{coupon.maxUses}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3 text-gray-500" />
                        <span className={isExpired(coupon.expiresAt) ? 'text-red-500' : ''}>
                          {new Date(coupon.expiresAt).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={coupon.active && !isExpired(coupon.expiresAt) ? "default" : "secondary"}>
                        {isExpired(coupon.expiresAt) ? "Expirado" : coupon.active ? "Ativo" : "Inativo"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => toggleCouponStatus(coupon.id)}
                          disabled={isExpired(coupon.expiresAt)}
                        >
                          {coupon.active ? "Desativar" : "Ativar"}
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditCoupon(coupon)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteCoupon(coupon.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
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
