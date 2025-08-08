"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface Notification {
  id: number
  title: string
  message: string
  type: 'order' | 'promotion' | 'system'
  read: boolean
  createdAt: string
}

interface NotificationsContextType {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => void
  markAsRead: (id: number) => void
  markAllAsRead: () => void
  getUnreadCount: () => number
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined)

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: "Novo Pedido #1001",
      message: "João Silva fez um pedido de R$ 45,90",
      type: "order",
      read: false,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: "Novo Pedido #1002", 
      message: "Maria Santos fez um pedido de R$ 78,50",
      type: "order",
      read: false,
      createdAt: new Date().toISOString()
    }
  ])

  const addNotification = (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => {
    const newNotification = {
      ...notification,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      read: false
    }
    
    setNotifications(prev => [newNotification, ...prev])
    
    // Simular notificação push no navegador
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/favicon.ico'
      })
    }
  }

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const getUnreadCount = () => {
    return notifications.filter(n => !n.read).length
  }

  return (
    <NotificationsContext.Provider value={{
      notifications,
      addNotification,
      markAsRead,
      markAllAsRead,
      getUnreadCount
    }}>
      {children}
    </NotificationsContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationsContext)
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationsProvider')
  }
  return context
}
