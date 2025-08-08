"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Clock, DollarSign, Settings, Store, Tag, Palette, MessageCircle, Lock } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useSettings } from "@/contexts/settings-context"
import { createClient } from "@/lib/supabase/client"

export default function AdminConfiguracoesPage() {
  const router = useRouter()
  const { settings, updateSettings } = useSettings()
  const [formData, setFormData] = useState(settings)
  const [newPassword, setNewPassword] = useState("")
  const [confirmNewPassword, setConfirmNewPassword] = useState("")
  const [passwordChangeMessage, setPasswordChangeMessage] = useState<string | null>(null)
  const [passwordChangeError, setPasswordChangeError] = useState<string | null>(null)
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("adminLoggedIn")
    if (!isLoggedIn) {
      router.push("/admin/login")
      return
    }
  }, [router])

  useEffect(() => {
    setFormData(settings)
  }, [settings])

  const handleSave = () => {
    updateSettings(formData)
    alert("Configurações salvas com sucesso!")
  }

  const handleInputChange = (field: string, value: string | number | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const themeOptions = [
    { value: "blue", label: "Azul", color: "bg-blue-500" },
    { value: "green", label: "Verde", color: "bg-green-500" },
    { value: "purple", label: "Roxo", color: "bg-purple-500" },
    { value: "red", label: "Vermelho", color: "bg-red-500" },
    { value: "orange", label: "Laranja", color: "bg-orange-500" },
    { value: "pink", label: "Rosa", color: "bg-pink-500" },
    { value: "indigo", label: "Índigo", color: "bg-indigo-500" },
    { value: "teal", label: "Verde-azulado", color: "bg-teal-500" }
  ]

  const handleChangePassword = async () => {
    setPasswordChangeMessage(null)
    setPasswordChangeError(null)

    if (newPassword.length < 6) {
      setPasswordChangeError("A nova senha deve ter pelo menos 6 caracteres.")
      return
    }

    if (newPassword !== confirmNewPassword) {
      setPasswordChangeError("As senhas não coincidem.")
      return
    }

    setIsChangingPassword(true)
    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({ password: newPassword })

    if (error) {
      setPasswordChangeError(error.message)
    } else {
      setPasswordChangeMessage("Senha alterada com sucesso!")
      setNewPassword("")
      setConfirmNewPassword("")
    }
    setIsChangingPassword(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
      <header className="bg-white shadow-lg border-b border-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link href="/admin/dashboard">
              <Button variant="ghost" size="sm" className="text-indigo-600 hover:text-indigo-700">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <div className="flex items-center space-x-3 ml-4">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Settings className="h-4 w-4 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Configurações do Supermercado
              </h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Nome do Supermercado */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-800">
                <Tag className="h-5 w-5 mr-2" />
                Nome do Supermercado
              </CardTitle>
              <CardDescription>
                Defina o nome que aparecerá em todo o sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="storeName">Nome do Supermercado</Label>
                <Input
                  id="storeName"
                  value={formData.storeName}
                  onChange={(e) => handleInputChange("storeName", e.target.value)}
                  placeholder="Ex: SuperFresh, Mercado Central..."
                />
              </div>
            </CardContent>
          </Card>

          {/* WhatsApp */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-800">
                <MessageCircle className="h-5 w-5 mr-2" />
                WhatsApp
              </CardTitle>
              <CardDescription>
                Número para contato direto dos clientes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="whatsappNumber">Número do WhatsApp</Label>
                <Input
                  id="whatsappNumber"
                  value={formData.whatsappNumber}
                  onChange={(e) => handleInputChange("whatsappNumber", e.target.value)}
                  placeholder="5511999999999"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Formato: código do país + DDD + número (sem espaços ou símbolos)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Tema e Cores */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-800">
                <Palette className="h-5 w-5 mr-2" />
                Tema e Cores
              </CardTitle>
              <CardDescription>
                Escolha a cor principal do seu site
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="themeColor">Cor do Tema</Label>
                <Select value={formData.themeColor} onValueChange={(value) => handleInputChange("themeColor", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma cor" />
                  </SelectTrigger>
                  <SelectContent>
                    {themeOptions.map((theme) => (
                      <SelectItem key={theme.value} value={theme.value}>
                        <div className="flex items-center">
                          <div className={`w-4 h-4 rounded ${theme.color} mr-2`}></div>
                          {theme.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {/* Preview da Cor */}
              <div>
                <Label>Preview</Label>
                <div className="mt-2 p-4 rounded-lg border bg-gray-50">
                  <div className={`w-full h-8 bg-${formData.themeColor}-500 rounded mb-2`}></div>
                  <div className="flex space-x-2">
                    <div className={`w-16 h-4 bg-${formData.themeColor}-600 rounded`}></div>
                    <div className={`w-16 h-4 bg-${formData.themeColor}-400 rounded`}></div>
                    <div className={`w-16 h-4 bg-${formData.themeColor}-200 rounded`}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Horário de Funcionamento */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-800">
                <Clock className="h-5 w-5 mr-2" />
                Horário de Funcionamento
              </CardTitle>
              <CardDescription>
                Defina os horários de abertura e fechamento
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="openTime">Horário de Abertura</Label>
                <Input
                  id="openTime"
                  type="time"
                  value={formData.openTime}
                  onChange={(e) => handleInputChange("openTime", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="closeTime">Horário de Fechamento</Label>
                <Input
                  id="closeTime"
                  type="time"
                  value={formData.closeTime}
                  onChange={(e) => handleInputChange("closeTime", e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="isOpen"
                  checked={formData.isOpen}
                  onCheckedChange={(checked) => handleInputChange("isOpen", checked)}
                />
                <Label htmlFor="isOpen">Supermercado Aberto</Label>
              </div>
            </CardContent>
          </Card>

          {/* Alterar Senha */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-800">
                <Lock className="h-5 w-5 mr-2" />
                Alterar Senha
              </CardTitle>
              <CardDescription>
                Mude a senha de acesso ao painel administrativo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="newPassword">Nova Senha</Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                />
              </div>
              <div>
                <Label htmlFor="confirmNewPassword">Confirmar Nova Senha</Label>
                <Input
                  id="confirmNewPassword"
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="Confirme sua nova senha"
                />
              </div>
              <Button 
                onClick={handleChangePassword} 
                className="w-full"
                disabled={isChangingPassword || !newPassword || !confirmNewPassword}
              >
                {isChangingPassword ? "Alterando..." : "Alterar Senha"}
              </Button>
              {passwordChangeMessage && (
                <p className="text-green-600 text-sm text-center">{passwordChangeMessage}</p>
              )}
              {passwordChangeError && (
                <p className="text-red-500 text-sm text-center">{passwordChangeError}</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Configurações de Entrega - Card maior */}
        <Card className="mt-6 bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center text-gray-800">
              <DollarSign className="h-5 w-5 mr-2" />
              Configurações de Entrega
            </CardTitle>
            <CardDescription>
              Defina valores de entrega e pedido mínimo
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="deliveryFee">Taxa de Entrega (R$)</Label>
              <Input
                id="deliveryFee"
                type="number"
                step="0.01"
                value={formData.deliveryFee}
                onChange={(e) => handleInputChange("deliveryFee", parseFloat(e.target.value))}
              />
            </div>
            <div>
              <Label htmlFor="minimumOrder">Pedido Mínimo (R$)</Label>
              <Input
                id="minimumOrder"
                type="number"
                step="0.01"
                value={formData.minimumOrder}
                onChange={(e) => handleInputChange("minimumOrder", parseFloat(e.target.value))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview das Configurações */}
        <Card className="mt-6 bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center text-gray-800">
              <Store className="h-5 w-5 mr-2" />
              Preview das Configurações
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Como aparecerá para os clientes:</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Nome:</strong> {formData.storeName} Delivery</p>
                <p><strong>Status:</strong> {formData.isOpen ? "🟢 Supermercado Aberto" : "🔴 Supermercado Fechado"}</p>
                <p><strong>Horário:</strong> {formData.openTime} às {formData.closeTime}</p>
                <p><strong>Taxa de Entrega:</strong> R$ {formData.deliveryFee.toFixed(2)}</p>
                <p><strong>Pedido Mínimo:</strong> R$ {formData.minimumOrder.toFixed(2)}</p>
                <p><strong>WhatsApp:</strong> +{formData.whatsappNumber}</p>
                <div className="flex items-center space-x-2 mt-3">
                  <span><strong>Cor do Tema:</strong></span>
                  <div className={`w-6 h-6 bg-${formData.themeColor}-500 rounded border`}></div>
                  <span className="capitalize">{formData.themeColor}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Botão Salvar */}
        <div className="mt-6 text-center">
          <Button 
            onClick={handleSave} 
            size="lg" 
            className={`w-full md:w-auto bg-gradient-to-r from-${formData.themeColor}-500 to-${formData.themeColor}-600 hover:from-${formData.themeColor}-600 hover:to-${formData.themeColor}-700`}
          >
            <Settings className="h-4 w-4 mr-2" />
            Salvar Configurações
          </Button>
        </div>
      </div>
    </div>
  )
}
