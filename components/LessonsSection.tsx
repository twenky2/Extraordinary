'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Play, Target, Clock, Star, ChevronDown, ChevronRight, ExternalLink, Download } from 'lucide-react'

interface Lesson {
  id: string
  title: string
  description: string
  duration: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  category: string
  resources: Resource[]
  completed: boolean
  progress: number
}

interface Resource {
  id: string
  type: 'video' | 'article' | 'exercise' | 'project'
  title: string
  description: string
  url?: string
  duration: string
}

export default function LessonsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [expandedLesson, setExpandedLesson] = useState<string | null>(null)

  const categories = [
    { id: 'all', name: 'All Lessons', count: 0 },
    { id: 'creativity', name: 'Creative Arts', count: 0 },
    { id: 'technology', name: 'Technology', count: 0 },
    { id: 'communication', name: 'Communication', count: 0 },
    { id: 'leadership', name: 'Leadership', count: 0 },
    { id: 'problem-solving', name: 'Problem Solving', count: 0 }
  ]

  const lessons: Lesson[] = [
    {
      id: '1',
      title: 'Fundamentals of Creative Thinking',
      description: 'Learn the core principles of creative thinking and how to apply them in various contexts',
      duration: '2-3 hours',
      difficulty: 'Beginner',
      category: 'creativity',
      progress: 0,
      completed: false,
      resources: [
        {
          id: 'r1',
          type: 'video',
          title: 'Introduction to Creative Thinking',
          description: 'A comprehensive overview of creative thinking principles',
          duration: '15 min',
          url: '#'
        },
        {
          id: 'r2',
          type: 'exercise',
          title: 'Creative Problem Solving Workshop',
          description: 'Hands-on exercises to practice creative thinking',
          duration: '45 min'
        },
        {
          id: 'r3',
          type: 'article',
          title: 'The Science Behind Creativity',
          description: 'Research-based insights into how creativity works',
          duration: '20 min',
          url: '#'
        }
      ]
    },
    {
      id: '2',
      title: 'Digital Art Fundamentals',
      description: 'Master the basics of digital art creation using modern tools and techniques',
      duration: '4-6 hours',
      difficulty: 'Beginner',
      category: 'creativity',
      progress: 0,
      completed: false,
      resources: [
        {
          id: 'r4',
          type: 'video',
          title: 'Getting Started with Digital Art',
          description: 'Essential tools and software for digital artists',
          duration: '25 min',
          url: '#'
        },
        {
          id: 'r5',
          type: 'project',
          title: 'Create Your First Digital Piece',
          description: 'Step-by-step project to create a complete digital artwork',
          duration: '2 hours'
        }
      ]
    },
    {
      id: '3',
      title: 'Web Development Basics',
      description: 'Learn HTML, CSS, and JavaScript fundamentals to build your first website',
      duration: '8-12 hours',
      difficulty: 'Beginner',
      category: 'technology',
      progress: 0,
      completed: false,
      resources: [
        {
          id: 'r6',
          type: 'video',
          title: 'HTML Structure and Elements',
          description: 'Learn the building blocks of web pages',
          duration: '30 min',
          url: '#'
        },
        {
          id: 'r7',
          type: 'exercise',
          title: 'Build a Simple Landing Page',
          description: 'Practice HTML and CSS with a real project',
          duration: '1 hour'
        },
        {
          id: 'r8',
          type: 'article',
          title: 'CSS Layout Techniques',
          description: 'Modern CSS approaches for responsive design',
          duration: '25 min',
          url: '#'
        }
      ]
    },
    {
      id: '4',
      title: 'Effective Public Speaking',
      description: 'Develop confidence and skills for impactful presentations and speeches',
      duration: '3-4 hours',
      difficulty: 'Intermediate',
      category: 'communication',
      progress: 0,
      completed: false,
      resources: [
        {
          id: 'r9',
          type: 'video',
          title: 'Overcoming Public Speaking Anxiety',
          description: 'Techniques to manage nervousness and build confidence',
          duration: '20 min',
          url: '#'
        },
        {
          id: 'r10',
          type: 'exercise',
          title: 'Speech Practice Sessions',
          description: 'Structured practice exercises for different speaking scenarios',
          duration: '1 hour'
        }
      ]
    },
    {
      id: '5',
      title: 'Team Leadership Principles',
      description: 'Learn essential leadership skills for managing and motivating teams',
      duration: '5-7 hours',
      difficulty: 'Intermediate',
      category: 'leadership',
      progress: 0,
      completed: false,
      resources: [
        {
          id: 'r11',
          type: 'video',
          title: 'Leadership Styles and When to Use Them',
          description: 'Understanding different approaches to leadership',
          duration: '30 min',
          url: '#'
        },
        {
          id: 'r12',
          type: 'article',
          title: 'Building High-Performing Teams',
          description: 'Strategies for team development and motivation',
          duration: '25 min',
          url: '#'
        }
      ]
    },
    {
      id: '6',
      title: 'Advanced Problem Solving',
      description: 'Master systematic approaches to complex problem analysis and solution design',
      duration: '6-8 hours',
      difficulty: 'Advanced',
      category: 'problem-solving',
      progress: 0,
      completed: false,
      resources: [
        {
          id: 'r13',
          type: 'video',
          title: 'Systematic Problem Analysis',
          description: 'Advanced frameworks for breaking down complex problems',
          duration: '35 min',
          url: '#'
        },
        {
          id: 'r14',
          type: 'project',
          title: 'Real-World Problem Solving Challenge',
          description: 'Apply advanced techniques to solve a complex business problem',
          duration: '3 hours'
        }
      ]
    }
  ]

  // Update category counts
  categories.forEach(cat => {
    if (cat.id === 'all') {
      cat.count = lessons.length
    } else {
      cat.count = lessons.filter(lesson => lesson.category === cat.id).length
    }
  })

  const filteredLessons = selectedCategory === 'all' 
    ? lessons 
    : lessons.filter(lesson => lesson.category === selectedCategory)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'Advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />
      case 'article': return <BookOpen className="w-4 h-4" />
      case 'exercise': return <Target className="w-4 h-4" />
      case 'project': return <Star className="w-4 h-4" />
      default: return <BookOpen className="w-4 h-4" />
    }
  }

  const toggleLesson = (lessonId: string) => {
    setExpandedLesson(expandedLesson === lessonId ? null : lessonId)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b bg-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Personalized Learning Path</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Based on your discovered talents, we've curated a collection of lessons and resources 
              to help you develop your skills and reach your full potential.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
                <span className="ml-2 bg-white/20 px-2 py-1 rounded-full text-xs">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Lessons Grid */}
        <div className="p-6">
          <div className="grid gap-6 max-w-6xl mx-auto">
            {filteredLessons.map((lesson, index) => (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-semibold text-gray-900">{lesson.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(lesson.difficulty)}`}>
                        {lesson.difficulty}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{lesson.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {lesson.duration}
                      </div>
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        {lesson.resources.length} resources
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Progress</span>
                        <span className="text-sm font-medium text-primary-600">{lesson.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${lesson.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => toggleLesson(lesson.id)}
                    className="ml-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {expandedLesson === lesson.id ? (
                      <ChevronDown className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {/* Expanded Resources */}
                <AnimatePresence>
                  {expandedLesson === lesson.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-6 pt-6 border-t border-gray-100"
                    >
                      <h4 className="font-semibold text-gray-900 mb-4">Learning Resources</h4>
                      <div className="space-y-3">
                        {lesson.resources.map((resource) => (
                          <div key={resource.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-white rounded-lg">
                                {getResourceIcon(resource.type)}
                              </div>
                              <div>
                                <h5 className="font-medium text-gray-900">{resource.title}</h5>
                                <p className="text-sm text-gray-600">{resource.description}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-500">{resource.duration}</span>
                              {resource.url ? (
                                <a
                                  href={resource.url}
                                  className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </a>
                              ) : (
                                <button className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                                  <Download className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-6 flex gap-3">
                        <button className="btn-primary">
                          Start Learning
                        </button>
                        <button className="btn-secondary">
                          Add to Favorites
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

