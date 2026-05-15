import React, { useState, useRef, useEffect } from 'react'
import { useChat } from '../context/ChatContext'
import { useOrder } from '../context/OrderContext'
import { 
  MessageCircle, 
  Send, 
  Phone, 
  MoreVertical,
  ChevronLeft,
  Truck,
  Clock,
  MapPin
} from 'lucide-react'

export default function Chat() {
  const { chats, activeChat, setActiveChat, sendMessage, markAsRead } = useChat()
  const { orders } = useOrder()
  const [newMessage, setNewMessage] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (activeChat) {
      markAsRead(activeChat.id)
    }
  }, [activeChat])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeChat?.messages])

  const handleSend = (e) => {
    e.preventDefault()
    if (newMessage.trim() && activeChat) {
      sendMessage(activeChat.id, newMessage.trim())
      setNewMessage('')
    }
  }

  const getOrderForChat = (chat) => orders.find(o => o.id === chat.orderId)

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-[calc(100vh-200px)] min-h-[500px]">
      <div className="flex h-full">
        {/* Chat List */}
        <div className={`w-full lg:w-80 border-r border-gray-100 flex flex-col ${activeChat ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900">Messages</h2>
            <p className="text-sm text-gray-500">Chat with your delivery agents</p>
          </div>
          <div className="flex-1 overflow-y-auto">
            {chats.map((chat) => {
              const order = getOrderForChat(chat)
              const lastMessage = chat.messages[chat.messages.length - 1]
              return (
                <button
                  key={chat.id}
                  onClick={() => setActiveChat(chat)}
                  className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-50 ${
                    activeChat?.id === chat.id ? 'bg-red-50' : ''
                  }`}
                >
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <Truck className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-gray-900 truncate">{chat.participant.name}</p>
                      {lastMessage && (
                        <span className="text-xs text-gray-400">
                          {new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">Order {chat.orderId}</p>
                    {lastMessage && (
                      <p className="text-sm text-gray-600 truncate mt-1">
                        {lastMessage.text}
                      </p>
                    )}
                    {chat.unreadCount > 0 && (
                      <span className="inline-flex items-center justify-center w-5 h-5 bg-red-600 text-white text-xs font-medium rounded-full mt-2">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Chat Area */}
        <div className={`flex-1 flex flex-col ${activeChat ? 'flex' : 'hidden lg:flex'}`}>
          {activeChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setActiveChat(null)}
                    className="lg:hidden p-2 -ml-2 hover:bg-gray-100 rounded-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <Truck className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{activeChat.participant.name}</p>
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      Online
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Phone className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Order Info Banner */}
              {(() => {
                const order = getOrderForChat(activeChat)
                return order ? (
                  <div className="bg-gray-50 p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                        {order.status.replace('_', ' ')}
                      </span>
                      <span className="text-sm text-gray-600">{order.item}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        ETA: {new Date(order.estimatedDelivery).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ) : null
              })()}

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <div className="text-center">
                  <span className="inline-block px-3 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">
                    Conversation started
                  </span>
                </div>
                {activeChat.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'customer' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] ${
                      message.sender === 'customer' 
                        ? 'chat-bubble-user' 
                        : 'chat-bubble-other'
                    } px-4 py-3`}>
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'customer' ? 'text-red-100' : 'text-gray-500'
                      }`}>
                        {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <form onSubmit={handleSend} className="p-4 border-t border-gray-100">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <MessageCircle className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Select a conversation</h3>
              <p className="text-gray-500 mt-2">Choose a chat from the list to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
