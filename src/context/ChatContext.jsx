import React, { createContext, useContext, useState } from 'react'

const ChatContext = createContext(null)

const mockChats = [
  {
    id: 'chat-1',
    orderId: 'ORD-002',
    participant: {
      name: 'Chidi Okafor',
      avatar: null,
      role: 'rider',
      phone: '+2348076543210'
    },
    messages: [
      {
        id: 'msg-1',
        sender: 'rider',
        text: 'Hello! I have picked up your package and I am on my way.',
        timestamp: new Date(Date.now() - 3600000 * 2.5).toISOString(),
        read: true
      },
      {
        id: 'msg-2',
        sender: 'customer',
        text: 'Great! Please be careful with the items.',
        timestamp: new Date(Date.now() - 3600000 * 2.4).toISOString(),
        read: true
      },
      {
        id: 'msg-3',
        sender: 'rider',
        text: 'I am currently on Third Mainland Bridge. ETA 30 minutes.',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        read: false
      }
    ],
    unreadCount: 1
  },
  {
    id: 'chat-2',
    orderId: 'ORD-001',
    participant: {
      name: 'Ahmed Musa',
      avatar: null,
      role: 'rider',
      phone: '+2348098765432'
    },
    messages: [
      {
        id: 'msg-4',
        sender: 'rider',
        text: 'Your package has been delivered successfully!',
        timestamp: new Date(Date.now() - 86400000 * 2 + 3600000 * 4.75).toISOString(),
        read: true
      },
      {
        id: 'msg-5',
        sender: 'customer',
        text: 'Thank you! Great service.',
        timestamp: new Date(Date.now() - 86400000 * 2 + 3600000 * 5).toISOString(),
        read: true
      }
    ],
    unreadCount: 0
  }
]

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(mockChats)
  const [activeChat, setActiveChat] = useState(null)

  const sendMessage = (chatId, text, sender = 'customer') => {
    const newMessage = {
      id: `msg-${Date.now()}`,
      sender,
      text,
      timestamp: new Date().toISOString(),
      read: sender === 'customer'
    }

    setChats(chats.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          unreadCount: sender === 'rider' ? chat.unreadCount + 1 : chat.unreadCount
        }
      }
      return chat
    }))
  }

  const markAsRead = (chatId) => {
    setChats(chats.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: chat.messages.map(m => ({ ...m, read: true })),
          unreadCount: 0
        }
      }
      return chat
    }))
  }

  const getChatByOrder = (orderId) => chats.find(c => c.orderId === orderId)

  const createChat = (orderId, participant) => {
    const newChat = {
      id: `chat-${Date.now()}`,
      orderId,
      participant,
      messages: [],
      unreadCount: 0
    }
    setChats([newChat, ...chats])
    return newChat
  }

  const value = {
    chats,
    activeChat,
    setActiveChat,
    sendMessage,
    markAsRead,
    getChatByOrder,
    createChat
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export const useChat = () => useContext(ChatContext)
