'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, User, Bot, Sparkles, Lightbulb, Target } from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'ai'
  content: string
  timestamp: Date
  suggestions?: string[]
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hi there! I'm your AI talent discovery assistant. I'm here to help you uncover your hidden talents and interests. Let's start with a simple question: What activities make you lose track of time when you're doing them?",
      timestamp: new Date(),
      suggestions: [
        "Playing music or instruments",
        "Solving puzzles or problems",
        "Creating art or crafts",
        "Reading or writing",
        "Working with technology"
      ]
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAIResponse = async (userMessage: string) => {
    setIsTyping(true)
    
    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))
    
    // AI response logic based on user input
    let response = ''
    let suggestions: string[] = []
    
    const lowerMessage = userMessage.toLowerCase()
    
    if (lowerMessage.includes('music') || lowerMessage.includes('instrument') || lowerMessage.includes('sing')) {
      response = "That's fascinating! Musical talent often indicates strong pattern recognition, emotional intelligence, and creative thinking. Have you ever considered how these skills could transfer to other areas like problem-solving or teaching? What specific aspects of music do you find most engaging?"
      suggestions = [
        "Learn music theory",
        "Try composing original pieces",
        "Explore different genres",
        "Practice with others"
      ]
    } else if (lowerMessage.includes('art') || lowerMessage.includes('draw') || lowerMessage.includes('create')) {
      response = "Creative expression is a powerful indicator of innovative thinking! Artistic abilities often translate to strong visualization skills, attention to detail, and the ability to see patterns others might miss. What kind of art speaks to you most, and how do you think this creativity could be applied in other areas?"
      suggestions = [
        "Experiment with new mediums",
        "Study art history",
        "Join creative communities",
        "Document your creative process"
      ]
    } else if (lowerMessage.includes('technology') || lowerMessage.includes('computer') || lowerMessage.includes('code')) {
      response = "Technical aptitude is incredibly valuable! This suggests logical thinking, problem-solving abilities, and adaptability to new systems. Technology is constantly evolving - what aspects of it do you find most exciting? This could open doors to many career paths."
      suggestions = [
        "Learn programming basics",
        "Explore AI and machine learning",
        "Build personal projects",
        "Study emerging tech trends"
      ]
    } else if (lowerMessage.includes('read') || lowerMessage.includes('write') || lowerMessage.includes('story')) {
      response = "Language and communication skills are fundamental to success in almost any field! Your interest in reading and writing suggests strong analytical thinking, empathy, and the ability to convey complex ideas clearly. What types of content do you find most compelling?"
      suggestions = [
        "Start a blog or journal",
        "Join a book club",
        "Practice creative writing",
        "Study communication techniques"
      ]
    } else if (lowerMessage.includes('puzzle') || lowerMessage.includes('problem') || lowerMessage.includes('solve')) {
      response = "Problem-solving abilities are highly sought after! This indicates strong analytical thinking, persistence, and the ability to break down complex challenges. What types of problems do you find most satisfying to solve? This skill set is valuable in many domains."
      suggestions = [
        "Try logic puzzles",
        "Learn strategic games",
        "Study mathematics",
        "Practice coding challenges"
      ]
    } else {
      response = "That's really interesting! Your response gives me insight into what drives you. Let me ask you this: When you think about the future, what kind of impact would you like to make? What problems in the world would you like to help solve? This can help us identify how your natural interests could translate into meaningful work."
      suggestions = [
        "Reflect on your values",
        "Identify community needs",
        "Research different fields",
        "Connect with mentors"
      ]
    }
    
    const aiMessage: Message = {
      id: Date.now().toString(),
      type: 'ai',
      content: response,
      timestamp: new Date(),
      suggestions
    }
    
    setMessages(prev => [...prev, aiMessage])
    setIsTyping(false)
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return
    
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    
    await generateAIResponse(inputValue)
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start gap-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.type === 'user' 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-secondary-600 text-white'
                }`}>
                  {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                
                <div className={`rounded-2xl px-4 py-3 ${
                  message.type === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  
                  {message.suggestions && message.type === 'ai' && (
                    <div className="mt-3 space-y-2">
                      <p className="text-xs text-gray-500 font-medium">💡 Try asking about:</p>
                      <div className="flex flex-wrap gap-2">
                        {message.suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="text-xs bg-white/20 hover:bg-white/30 px-2 py-1 rounded-full transition-colors"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-secondary-600 text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-gray-100 rounded-2xl px-4 py-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t bg-gray-50 p-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Tell me more about your interests..."
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              rows={1}
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white p-3 rounded-lg transition-colors flex-shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        <div className="mt-3 text-xs text-gray-500 text-center">
          💡 The AI is analyzing your responses to discover patterns in your talents and interests
        </div>
      </div>
    </div>
  )
}

