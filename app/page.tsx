'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Brain, Gamepad2, BookOpen, MessageCircle, Target } from 'lucide-react'
import ChatInterface from '@/components/ChatInterface'
import QuizSection from '@/components/QuizSection'
import LessonsSection from '@/components/LessonsSection'

export default function Home() {
  const [activeSection, setActiveSection] = useState<'chat' | 'quiz' | 'lessons' | null>(null)

  const features = [
    {
      icon: MessageCircle,
      title: 'AI Chat Discovery',
      description: 'Have natural conversations with our AI to uncover your interests and potential talents',
      action: () => setActiveSection('chat')
    },
    {
      icon: Gamepad2,
      title: 'Interactive Quizzes',
      description: 'Engage in fun quizzes and games designed to reveal your hidden abilities',
      action: () => setActiveSection('quiz')
    },
    {
      icon: BookOpen,
      title: 'Personalized Lessons',
      description: 'Get customized learning paths and resources to develop your discovered talents',
      action: () => setActiveSection('lessons')
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-6">
              <Sparkles className="w-16 h-16 text-yellow-300 animate-pulse" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Discover Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                Hidden Talents
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-primary-100">
              Let our AI guide you through an exciting journey of self-discovery. 
              Chat, play, and learn your way to uncovering what you're truly great at.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setActiveSection('chat')}
                className="btn-accent text-lg px-8 py-4"
              >
                Start Your Journey
              </button>
              <button 
                onClick={() => setActiveSection('quiz')}
                className="btn-secondary text-lg px-8 py-4"
              >
                Take a Quick Quiz
              </button>
            </div>
          </motion.div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <Brain className="w-12 h-12 animate-bounce-gentle" />
        </div>
        <div className="absolute top-40 right-20 opacity-20">
          <Target className="w-10 h-10 animate-bounce-gentle" style={{ animationDelay: '0.5s' }} />
        </div>
        <div className="absolute bottom-20 left-1/4 opacity-20">
          <Gamepad2 className="w-8 h-8 animate-bounce-gentle" style={{ animationDelay: '1s' }} />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our AI-powered platform uses multiple approaches to help you discover and develop your talents
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="card hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onClick={feature.action}
              >
                <div className="text-center">
                  <div className="inline-flex p-4 bg-primary-100 rounded-full mb-4 group-hover:bg-primary-200 transition-colors">
                    <feature.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Sections */}
      {activeSection === 'chat' && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl h-[80vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-xl font-semibold">AI Talent Discovery Chat</h3>
              <button 
                onClick={() => setActiveSection(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <ChatInterface />
          </div>
        </div>
      )}

      {activeSection === 'quiz' && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl h-[80vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-xl font-semibold">Talent Discovery Quiz</h3>
              <button 
                onClick={() => setActiveSection(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <QuizSection />
          </div>
        </div>
      )}

      {activeSection === 'lessons' && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl h-[80vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-xl font-semibold">Personalized Lessons</h3>
              <button 
                onClick={() => setActiveSection(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <LessonsSection />
          </div>
        </div>
      )}
    </div>
  )
}

