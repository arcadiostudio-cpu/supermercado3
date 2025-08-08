"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Plus, Edit, Trash2, Percent, Package, Search, Filter } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { usePromotions } from "@/contexts/promotions-context"
import { useProducts } from "@/contexts/products-context"
import { useCategories } from "@/contexts/categories-context"

export default function AdminPromocoesPage() {
const router = useRouter()
const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
const [editingPromotion, setEditingPromotion] = useState(null)
const [productSearch, setProductSearch] = useState("")
const [selectedCategory, setSelectedCategory] = useState("all")
const [newPromotion, setNewPromotion] = useState({
title: "",
description: "",
discount: "",
image: "",
active: true,
productIds: []
})

const { promotions, addPromotion, removePromotion, updatePromotion, togglePromotionStatus } = usePromotions()
const { products } = useProducts()
const { categories } = useCategories()

useEffect(() => {
const isLoggedIn = localStorage.getItem("adminLoggedIn")
if (!isLoggedIn) {
  router.push("/admin/login")
  return
}
}, [router])

const filteredProducts = products.filter(product => {
const matchesSearch = product.name.toLowerCase().includes(productSearch.toLowerCase())
const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
return matchesSearch && matchesCategory
})

const handleAddPromotion = () => {
if (newPromotion.title && newPromotion.description && newPromotion.discount) {
  addPromotion({
    title: newPromotion.title,
    description: newPromotion.description,
    discount: parseInt(newPromotion.discount),
    image: newPromotion.image || "/placeholder.svg?height=200&width=400",
    active: newPromotion.active,
    productIds: newPromotion.productIds
  })
  resetForm()
  setIsAddDialogOpen(false)
}
}

const handleEditPromotion = (promotion) => {
setEditingPromotion(promotion)
setNewPromotion({
  title: promotion.title,
  description: promotion.description,
  discount: promotion.discount.toString(),
  image: promotion.image,
  active: promotion.active,
  productIds: promotion.productIds || []
})
setIsEditDialogOpen(true)
}

const handleUpdatePromotion = () => {
if (editingPromotion && newPromotion.title && newPromotion.description && newPromotion.discount) {
  updatePromotion(editingPromotion.id, {
    title: newPromotion.title,
    description: newPromotion.description,
    discount: parseInt(newPromotion.discount),
    image: newPromotion.image,
    active: newPromotion.active,
    productIds: newPromotion.productIds
  })
  resetForm()
  setEditingPromotion(null)
  setIsEditDialogOpen(false)
}
}

const handleDeletePromotion = (id: number) => {
if (confirm("Tem certeza que deseja excluir esta promoção?")) {
  removePromotion(id)
}
}

const resetForm = () => {
setNewPromotion({
  title: "",
  description: "",
  discount: "",
  image: "",
  active: true,
  productIds: []
})
setEditingPromotion(null)
setProductSearch("")
setSelectedCategory("all")
}

const handleProductToggle = (productId: number, checked: boolean) => {
setNewPromotion(prev => ({
  ...prev,
  productIds: checked 
    ? [...prev.productIds, productId]
    : prev.productIds.filter(id => id !== productId)
}))
}

const ProductSelector = () => (
<div className="h-full flex flex-col">
  <Label className="text-lg font-semibold flex items-center mb-4">
    <Package className="h-5 w-5 mr-2" />
    Produtos da Promoção
  </Label>
  
  {/* Filtros */}
  <div className="space-y-3 mb-4 flex-shrink-0">
    <div className="flex space-x-3">
      <div className="flex-1">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Buscar produtos..."
            value={productSearch}
            onChange={(e) => setProductSearch(e.target.value)}
            className="pl-10 h-12"
          />
        </div>
      </div>
      <div className="w-64">
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="h-12">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Categoria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Categorias</SelectItem>
            {categories.map(category => (
              <SelectItem key={category.id} value={category.name}>
                <div className="flex items-center">
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  </div>

  {/* Lista de produtos com altura total */}
  <div className="border rounded-lg p-2 sm:p-4 flex-1 overflow-y-auto bg-gray-50">
    <div className="grid grid-cols-1 gap-2 sm:gap-4"> {/* Simplificado para 1 coluna em todas as telas para melhor legibilidade sem imagem */}
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <div key={product.id} className="flex items-center space-x-3 p-2 sm:p-3 bg-white hover:bg-blue-50 rounded-lg border transition-colors">
            <Checkbox
              id={`product-${product.id}`}
              checked={newPromotion.productIds.includes(product.id)}
              onCheckedChange={(checked) => handleProductToggle(product.id, checked)}
              className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm sm:text-base truncate">{product.name}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-sm sm:text-base font-bold text-green-600">R$ {product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-xs sm:text-sm text-gray-500 line-through">
                    R$ {product.originalPrice.toFixed(2)}
                  </span>
                )}
                <Badge variant="outline" className="text-xs sm:text-sm w-fit">{product.category}</Badge>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full text-center py-8 sm:py-16 text-gray-500">
          <Package className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-3 sm:mb-4 opacity-50" />
          <p className="text-lg sm:text-xl font-medium">Nenhum produto encontrado</p>
          <p className="text-sm">Tente ajustar os filtros de busca</p>
        </div>
      )}
    </div>
  </div>
  
  {/* Contador de produtos selecionados */}
  <div className="mt-4 p-4 bg-blue-50 rounded-lg flex-shrink-0">
    <p className="text-lg font-semibold text-blue-800">
      ✅ {newPromotion.productIds.length} produto(s) selecionado(s) para esta promoção
    </p>
  </div>
</div>
)

return (
<div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
  <header className="bg-white shadow-lg border-b border-purple-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center">
          <Link href="/admin/dashboard">
            <Button variant="ghost" size="sm" className="text-purple-600 hover:text-purple-700">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
          </Link>
          <div className="flex items-center space-x-3 ml-4">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Percent className="h-4 w-4 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Gerenciar Promoções
            </h1>
          </div>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
          setIsAddDialogOpen(open)
          if (!open) resetForm()
        }}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
              <Plus className="h-4 w-4 mr-2" />
              Nova Promoção
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-[98vw] w-[98vw] max-h-[95vh] h-[95vh] overflow-hidden flex flex-col">
            <DialogHeader>
              <DialogTitle>Criar Nova Promoção</DialogTitle>
              <DialogDescription>
                Preencha as informações da promoção e selecione os produtos
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 flex-1 overflow-hidden">
              <div className="xl:col-span-1 space-y-4 overflow-y-auto pr-4">
                <div>
                  <Label htmlFor="title">Título da Promoção</Label>
                  <Input
                    id="title"
                    value={newPromotion.title}
                    onChange={(e) => setNewPromotion(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Ex: Frutas da Estação"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    value={newPromotion.description}
                    onChange={(e) => setNewPromotion(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Descreva a promoção..."
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="discount">Desconto (%)</Label>
                  <Input
                    id="discount"
                    type="number"
                    value={newPromotion.discount}
                    onChange={(e) => setNewPromotion(prev => ({ ...prev, discount: e.target.value }))}
                    placeholder="Ex: 30"
                  />
                </div>
                <div>
                  <Label htmlFor="image">URL da Imagem (opcional)</Label>
                  <Input
                    id="image"
                    value={newPromotion.image}
                    onChange={(e) => setNewPromotion(prev => ({ ...prev, image: e.target.value }))}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="xl:col-span-2 overflow-hidden">
                <ProductSelector />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={handleAddPromotion} className="w-full lg:w-auto">
                Criar Promoção
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Dialog de Edição */}
        <Dialog open={isEditDialogOpen} onOpenChange={(open) => {
          setIsEditDialogOpen(open)
          if (!open) resetForm()
        }}>
          <DialogContent className="max-w-[98vw] w-[98vw] max-h-[95vh] h-[95vh] overflow-hidden flex flex-col">
            <DialogHeader>
              <DialogTitle>Editar Promoção</DialogTitle>
              <DialogDescription>
                Atualize as informações da promoção e produtos
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 flex-1 overflow-hidden">
              <div className="xl:col-span-1 space-y-4 overflow-y-auto pr-4">
                <div>
                  <Label htmlFor="edit-title">Título da Promoção</Label>
                  <Input
                    id="edit-title"
                    value={newPromotion.title}
                    onChange={(e) => setNewPromotion(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Ex: Frutas da Estação"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-description">Descrição</Label>
                  <Textarea
                    id="edit-description"
                    value={newPromotion.description}
                    onChange={(e) => setNewPromotion(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Descreva a promoção..."
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-discount">Desconto (%)</Label>
                  <Input
                    id="edit-discount"
                    type="number"
                    value={newPromotion.discount}
                    onChange={(e) => setNewPromotion(prev => ({ ...prev, discount: e.target.value }))}
                    placeholder="Ex: 30"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-image">URL da Imagem (opcional)</Label>
                  <Input
                    id="edit-image"
                    value={newPromotion.image}
                    onChange={(e) => setNewPromotion(prev => ({ ...prev, image: e.target.value }))}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="xl:col-span-2 overflow-hidden">
                <ProductSelector />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={handleUpdatePromotion} className="w-full lg:w-auto">
                Atualizar Promoção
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
          <Percent className="h-5 w-5 mr-2" />
          Promoções ({promotions.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Imagem</TableHead>
              <TableHead>Título</TableHead>
              <TableHead>Descrição</TableHead>
              <TableHead>Desconto</TableHead>
              <TableHead>Produtos</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {promotions.map((promotion) => (
              <TableRow key={promotion.id}>
                <TableCell>
                  <div className="relative h-16 w-24">
                    <Image
                      src={promotion.image || "/placeholder.svg"}
                      alt={promotion.title}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                </TableCell>
                <TableCell className="font-medium">{promotion.title}</TableCell>
                <TableCell className="max-w-xs truncate">{promotion.description}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-red-100 text-red-800">
                    <Percent className="h-3 w-3 mr-1" />
                    {promotion.discount}%
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700">
                    <Package className="h-3 w-3 mr-1" />
                    {promotion.productIds?.length || 0} produtos
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={promotion.active ? "default" : "secondary"}>
                    {promotion.active ? "Ativa" : "Inativa"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => togglePromotionStatus(promotion.id)}
                    >
                      {promotion.active ? "Desativar" : "Ativar"}
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleEditPromotion(promotion)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleDeletePromotion(promotion.id)}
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
