"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Plus, Edit, Trash2, Palette } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCategories } from "@/contexts/categories-context"

export default function AdminCategoriasPage() {
  const router = useRouter()
  const { categories, addCategory, removeCategory, updateCategory } = useCategories()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [newCategory, setNewCategory] = useState({
    name: "",
    icon: "",
    color: "bg-gray-100"
  })

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("adminLoggedIn")
    if (!isLoggedIn) {
      router.push("/admin/login")
      return
    }
  }, [router])

  const colorOptions = [
    { value: "bg-red-100", label: "Vermelho", preview: "bg-red-100" },
    { value: "bg-blue-100", label: "Azul", preview: "bg-blue-100" },
    { value: "bg-green-100", label: "Verde", preview: "bg-green-100" },
    { value: "bg-yellow-100", label: "Amarelo", preview: "bg-yellow-100" },
    { value: "bg-purple-100", label: "Roxo", preview: "bg-purple-100" },
    { value: "bg-pink-100", label: "Rosa", preview: "bg-pink-100" },
    { value: "bg-amber-100", label: "Âmbar", preview: "bg-amber-100" },
    { value: "bg-orange-100", label: "Laranja", preview: "bg-orange-100" }
  ]

  const handleAddCategory = () => {
    if (newCategory.name && newCategory.icon) {
      addCategory(newCategory)
      setNewCategory({ name: "", icon: "", color: "bg-gray-100" })
      setIsAddDialogOpen(false)
    }
  }

  const handleDeleteCategory = (id: number) => {
    if (confirm("Tem certeza que deseja excluir esta categoria?")) {
      removeCategory(id)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/admin/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Dashboard
                </Button>
              </Link>
              <h1 className="text-xl font-bold text-green-600 ml-4">Gerenciar Categorias</h1>
            </div>
            
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Categoria
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Adicionar Nova Categoria</DialogTitle>
                  <DialogDescription>
                    Preencha as informações da categoria
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nome da Categoria</Label>
                    <Input
                      id="name"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Ex: Bebidas"
                    />
                  </div>
                  <div>
                    <Label htmlFor="icon">Emoji/Ícone</Label>
                    <Input
                      id="icon"
                      value={newCategory.icon}
                      onChange={(e) => setNewCategory(prev => ({ ...prev, icon: e.target.value }))}
                      placeholder="Ex: 🥤"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Use um emoji ou ícone para representar a categoria
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="color">Cor de Fundo</Label>
                    <Select value={newCategory.color} onValueChange={(value) => setNewCategory(prev => ({ ...prev, color: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma cor" />
                      </SelectTrigger>
                      <SelectContent>
                        {colorOptions.map((color) => (
                          <SelectItem key={color.value} value={color.value}>
                            <div className="flex items-center">
                              <div className={`w-4 h-4 rounded ${color.preview} mr-2`}></div>
                              {color.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {/* Preview */}
                  <div>
                    <Label>Preview</Label>
                    <div className={`${newCategory.color} rounded-lg p-4 text-center border`}>
                      <div className="text-2xl mb-2">{newCategory.icon || "📦"}</div>
                      <p className="text-sm font-medium text-gray-700">{newCategory.name || "Nome da Categoria"}</p>
                    </div>
                  </div>
                  
                  <Button onClick={handleAddCategory} className="w-full">
                    Adicionar Categoria
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Categorias ({categories.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Preview</TableHead>
                  <TableHead>Nome</TableHead>
                  <TableHead>Ícone</TableHead>
                  <TableHead>Cor</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell>
                      <div className={`${category.color} rounded-lg p-3 text-center w-16`}>
                        <div className="text-lg">{category.icon}</div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{category.name}</TableCell>
                    <TableCell className="text-2xl">{category.icon}</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <div className={`w-4 h-4 rounded ${category.color} mr-2`}></div>
                        <span className="text-sm">{category.color}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteCategory(category.id)}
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
