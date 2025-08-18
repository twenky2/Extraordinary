'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Target, Trophy, ArrowRight, RefreshCw, CheckCircle } from 'lucide-react'

interface QuizQuestion {
  id: number
  question: string
  options: string[]
  category: string
  weight: number
}

interface QuizResult {
  category: string
  score: number
  description: string
  strengths: string[]
  developmentAreas: string[]
}

export default function QuizSection() {
  const [currentQuiz, setCurrentQuiz] = useState<'personality' | 'skills' | 'interests' | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [showResults, setShowResults] = useState(false)
  const [results, setResults] = useState<QuizResult[]>([])

  const quizzes = {
    personality: {
      title: 'Personality & Work Style',
      description: 'Discover how you naturally approach challenges and work with others',
      icon: Brain,
      questions: [
        {
          id: 1,
          question: "When working on a project, I prefer to:",
          options: [
            "Work independently and focus deeply",
            "Collaborate with a team and brainstorm",
            "Follow a structured plan step by step",
            "Adapt and change approach as needed"
          ],
          category: "work_style",
          weight: 1
        },
        {
          id: 2,
          question: "In group situations, I typically:",
          options: [
            "Take charge and lead the discussion",
            "Listen carefully and offer thoughtful input",
            "Focus on practical solutions and execution",
            "Encourage others and build consensus"
          ],
          category: "leadership",
          weight: 1
        },
        {
          id: 3,
          question: "When learning something new, I:",
          options: [
            "Need to understand the theory first",
            "Learn best by doing and experimenting",
            "Prefer visual demonstrations and examples",
            "Like to discuss and explain to others"
          ],
          category: "learning_style",
          weight: 1
        }
      ]
    },
    skills: {
      title: 'Technical & Creative Skills',
      description: 'Assess your current abilities and natural aptitudes',
      icon: Target,
      questions: [
        {
          id: 1,
          question: "I can easily:",
          options: [
            "Solve complex mathematical problems",
            "Create original artwork or designs",
            "Write compelling stories or content",
            "Build or fix mechanical things"
          ],
          category: "technical_aptitude",
          weight: 1
        },
        {
          id: 2,
          question: "When presented with a problem, I:",
          options: [
            "Analyze it systematically and logically",
            "Come up with creative and innovative solutions",
            "Research and gather information thoroughly",
            "Trust my intuition and gut feeling"
          ],
          category: "problem_solving",
          weight: 1
        },
        {
          id: 3,
          question: "I'm most comfortable with:",
          options: [
            "Numbers, data, and analytical thinking",
            "Artistic expression and creative projects",
            "Language, communication, and writing",
            "Physical tasks and hands-on work"
          ],
          category: "comfort_zones",
          weight: 1
        }
      ]
    },
    interests: {
      title: 'Passions & Motivations',
      description: 'Explore what truly excites and motivates you',
      icon: Trophy,
      questions: [
        {
          id: 1,
          question: "I feel most energized when:",
          options: [
            "Solving complex puzzles or challenges",
            "Creating something beautiful or meaningful",
            "Helping others achieve their goals",
            "Learning about new technologies or ideas"
          ],
          category: "energy_sources",
          weight: 1
        },
        {
          id: 2,
          question: "My ideal weekend involves:",
          options: [
            "Exploring nature and outdoor activities",
            "Reading, studying, or learning online",
            "Socializing with friends and family",
            "Working on personal projects or hobbies"
          ],
          category: "lifestyle_preferences",
          weight: 1
        },
        {
          id: 3,
          question: "I'm most motivated by:",
          options: [
            "Making a positive impact on others",
            "Achieving personal growth and mastery",
            "Financial security and stability",
            "Recognition and appreciation from others"
          ],
          category: "motivation_factors",
          weight: 1
        }
      ]
    }
  }

  const handleAnswer = (answerIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: answerIndex
    }))
  }

  const nextQuestion = () => {
    if (currentQuestion < quizzes[currentQuiz!].questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      calculateResults()
    }
  }

  const calculateResults = () => {
    const quiz = quizzes[currentQuiz!]
    const categoryScores: Record<string, number> = {}
    
    quiz.questions.forEach(q => {
      const answer = answers[q.id]
      if (answer !== undefined) {
        categoryScores[q.category] = (categoryScores[q.category] || 0) + (answer + 1) * q.weight
      }
    })

    const results: QuizResult[] = Object.entries(categoryScores).map(([category, score]) => {
      const maxScore = quiz.questions.filter(q => q.category === category).length * 4
      const percentage = (score / maxScore) * 100
      
      let description = ''
      let strengths: string[] = []
      let developmentAreas: string[] = []
      
      if (percentage >= 80) {
        description = 'Exceptional strength in this area'
        strengths = ['Natural talent', 'High confidence', 'Quick learning']
        developmentAreas = ['Advanced techniques', 'Teaching others', 'Leadership roles']
      } else if (percentage >= 60) {
        description = 'Good foundation with room for growth'
        strengths = ['Solid understanding', 'Consistent performance', 'Reliable skills']
        developmentAreas = ['Practice and refinement', 'Advanced concepts', 'Specialization']
      } else {
        description = 'Developing area with potential for growth'
        strengths = ['Willingness to learn', 'Fresh perspective', 'Growth mindset']
        developmentAreas = ['Basic foundations', 'Regular practice', 'Seeking guidance']
      }
      
      return {
        category: category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
        score: percentage,
        description,
        strengths,
        developmentAreas
      }
    })
    
    setResults(results)
    setShowResults(true)
  }

  const resetQuiz = () => {
    setCurrentQuiz(null)
    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
    setResults([])
  }

  const startQuiz = (quizType: 'personality' | 'skills' | 'interests') => {
    setCurrentQuiz(quizType)
    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
  }

  if (showResults) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Quiz Results</h2>
            <p className="text-gray-600">Here's what we discovered about your talents!</p>
          </motion.div>

          <div className="space-y-6">
            {results.map((result, index) => (
              <motion.div
                key={result.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{result.category}</h3>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">{Math.round(result.score)}%</div>
                    <div className="text-sm text-gray-500">Score</div>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4">{result.description}</p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-green-700 mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Your Strengths
                    </h4>
                    <ul className="space-y-1">
                      {result.strengths.map((strength, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-blue-700 mb-2 flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Development Areas
                    </h4>
                    <ul className="space-y-1">
                      {result.developmentAreas.map((area, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="border-t p-4 bg-gray-50">
          <div className="flex gap-3 justify-center">
            <button
              onClick={resetQuiz}
              className="btn-secondary"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Take Another Quiz
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (currentQuiz) {
    const quiz = quizzes[currentQuiz]
    const currentQ = quiz.questions[currentQuestion]
    const hasAnswered = answers[currentQ.id] !== undefined
    
    return (
      <div className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{quiz.title}</h2>
            <p className="text-gray-600">{quiz.description}</p>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-500">Question {currentQuestion + 1} of {quiz.questions.length}</span>
              <span className="text-sm text-gray-500">{Math.round(((currentQuestion + 1) / quiz.questions.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              {currentQ.question}
            </h3>
            
            <div className="space-y-3">
              {currentQ.options.map((option, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleAnswer(index)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                    answers[currentQ.id] === index
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                  }`}
                >
                  <span className="font-medium">{option}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
        
        <div className="border-t p-4 bg-gray-50">
          <div className="flex justify-between">
            <button
              onClick={resetQuiz}
              className="text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg transition-colors"
            >
              Back to Quizzes
            </button>
            
            <button
              onClick={nextQuestion}
              disabled={!hasAnswered}
              className="btn-primary disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {currentQuestion === quiz.questions.length - 1 ? 'See Results' : 'Next Question'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Discover Your Talents</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take our interactive quizzes to uncover your hidden abilities and get personalized insights
          </p>
        </div>

        <div className="grid gap-6 max-w-4xl mx-auto">
          {Object.entries(quizzes).map(([key, quiz]) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              className="card cursor-pointer hover:shadow-xl transition-all duration-300"
              onClick={() => startQuiz(key as any)}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary-100 rounded-full">
                  <quiz.icon className="w-8 h-8 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{quiz.title}</h3>
                  <p className="text-gray-600">{quiz.description}</p>
                </div>
                <ArrowRight className="w-6 h-6 text-gray-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

