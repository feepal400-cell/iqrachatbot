"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Bot, User, BookOpen, Sparkles, Trash2 } from 'lucide-react'
import { chatWithDocument } from "./actions"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your Iqra University Academic Policy Assistant. I can help you with questions about admission requirements, academic regulations, grading systems, examination rules, and more. What would you like to know?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await chatWithDocument(input.trim())

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error: any) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: error.message || "I apologize, but I encountered an error while processing your question. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleClearChat = () => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content:
          "Hello! I'm your Iqra University Academic Policy Assistant. I can help you with questions about admission requirements, academic regulations, grading systems, examination rules, and more. What would you like to know?",
        timestamp: new Date(),
      },
    ])
    setInput("")
  }

  const suggestedQuestions = [
    "What are the admission requirements for Bachelor's programs?",
    "What is the minimum CGPA required for graduation?",
    "How does the grading system work?",
    "What are the attendance requirements?",
  ]

  const formatMessage = (content: string) => {
    const parts = content.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <Card className="h-[90vh] flex flex-col bg-white border border-gray-100 shadow-2xl rounded-[2rem] overflow-hidden">
          
          {/* Header */}
          <CardHeader className="bg-white border-b border-gray-100 p-6 relative">
            <CardTitle className="flex items-center gap-4 text-2xl font-semibold text-gray-800">
              <div className="p-2.5 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-xl shadow-inner shrink-0">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              Iqra University Guider
            </CardTitle>
            <p className="text-gray-600 text-sm font-medium flex items-center gap-1.5 mt-1">
              <Sparkles className="h-4 w-4 text-purple-500" />
              AI-powered academic policy guidance
            </p>
            <CardAction className="mt-2 mr-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearChat}
                className="text-gray-500 hover:text-red-600 hover:bg-red-50 border-gray-200 shadow-sm transition-colors rounded-full px-4"
                title="Clear Chat"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear Chat
              </Button>
            </CardAction>
          </CardHeader>

          {/* Chat Area */}
          <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-4 ${message.role === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-300`}
                  >
                    <div
                      className={`flex gap-3 max-w-[85%] ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                    >
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                          message.role === "user" 
                            ? "bg-gradient-to-tr from-blue-600 to-blue-400 text-white" 
                            : "bg-white border border-gray-100 text-purple-600"
                        }`}
                      >
                        {message.role === "user" ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                      </div>
                      <div
                        className={`rounded-2xl p-4 shadow-sm border ${
                          message.role === "user" 
                            ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white border-transparent rounded-tr-sm" 
                            : "bg-white text-gray-800 border-gray-100 rounded-tl-sm"
                        }`}
                      >
                        <div className="text-[15px] leading-relaxed whitespace-pre-wrap">{formatMessage(message.content)}</div>
                        <p className={`text-[11px] mt-2 font-medium ${message.role === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                          {mounted ? message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-4 justify-start animate-in fade-in">
                    <div className="w-10 h-10 rounded-2xl bg-white border border-gray-100 text-purple-600 shadow-sm flex items-center justify-center">
                      <Bot className="h-5 w-5" />
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center">
                      <div className="flex space-x-1.5">
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.15s" }}></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.3s" }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Suggested Questions */}
            {messages.length === 1 && (
              <div className="p-4 bg-slate-50 border-t border-gray-100">
                <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Suggested Topics</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => setInput(question)}
                      className="text-xs bg-white border-gray-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all shadow-sm rounded-full px-4"
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100">
              <form onSubmit={handleSubmit} className="flex gap-3 relative">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question about university policies..."
                  disabled={isLoading}
                  className="flex-1 bg-gray-50 border-gray-200 focus-visible:ring-blue-500/30 focus-visible:border-blue-400 text-gray-800 placeholder:text-gray-400 rounded-full h-12 px-6 shadow-sm text-[15px]"
                />
                <Button 
                  type="submit" 
                  disabled={isLoading || !input.trim()}
                  className="h-12 w-12 rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white shadow-md transition-all hover:scale-105 active:scale-95 flex-shrink-0 p-0"
                >
                  <Send className="h-5 w-5 ml-0.5" />
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}