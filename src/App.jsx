import { useState, useEffect, useRef } from 'react'
import { Send, MessageCircle, Settings } from 'lucide-react'
import { questions, getNextQuestion, getResponse, getOption } from './data/questions'

function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Welcome to AI Study Assistant! 👋 I'm here to help you learn. Let me get to know you better by asking some quick questions. This will help me customize your learning experience.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])
  
  const [currentQuestion, setCurrentQuestion] = useState(questions[0])
  const [selectedOptions, setSelectedOptions] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Add initial question to chat after welcome
  useEffect(() => {
    const timer = setTimeout(() => {
      if (messages.length === 1) {
        setMessages(prev => [...prev, {
          id: 2,
          type: 'bot',
          text: currentQuestion.question,
          isQuestion: true,
          questionId: currentQuestion.id,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }])
      }
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleOptionSelect = (optionId) => {
    setIsLoading(true)
    
    // Get the selected option text
    const selectedText = getOption(currentQuestion.id, optionId)
    
    // Add user's selected option as a message
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: selectedText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    
    setMessages(prev => [...prev, userMessage])
    setSelectedOptions(prev => ({
      ...prev,
      [currentQuestion.id]: optionId
    }))

    // Simulate AI thinking delay
    setTimeout(() => {
      // Get AI response based on selection
      const aiResponse = getResponse(currentQuestion.id, optionId)
      
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        text: aiResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      
      setMessages(prev => [...prev, botMessage])
      setIsLoading(false)

      // Check if there are more questions
      const nextQuestion = getNextQuestion(currentQuestion.id)
      
      if (nextQuestion) {
        // Add next question after a delay
        setTimeout(() => {
          const nextQuestionMessage = {
            id: messages.length + 3,
            type: 'bot',
            text: nextQuestion.question,
            isQuestion: true,
            questionId: nextQuestion.id,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
          setMessages(prev => [...prev, nextQuestionMessage])
          setCurrentQuestion(nextQuestion)
        }, 1500)
      } else {
        // All questions answered
        setTimeout(() => {
          const finalMessage = {
            id: messages.length + 4,
            type: 'bot',
            text: "Perfect! I've learned about your preferences. Based on your answers, I've created a personalized learning path for you. 🎯\n\n💡 Your Profile:\n• Learning Style: Based on your preferences\n• Time Commitment: Consistent daily practice\n• Goals: Aligned with your aspirations\n\nLet's start your AI journey! What would you like to explore first?",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
          setMessages(prev => [...prev, finalMessage])
        }, 1500)
      }
    }, 1500)
  }

  // Get the last bot message that contains options
  const lastBotMessage = messages.filter(m => m.type === 'bot').pop()
  const showOptions = !isLoading && lastBotMessage?.isQuestion && !selectedOptions[lastBotMessage?.questionId]

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex flex-col hidden md:flex">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-bold mb-2">AI Study Assistant</h1>
          <p className="text-sm text-slate-400">EduSphere</p>
          <p className="text-xs text-slate-500 mt-3">Interactive Learning Path</p>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <h3 className="text-xs uppercase text-slate-400 font-semibold mb-4">Progress</h3>
          <div className="space-y-2">
            {questions.map((q, idx) => (
              <div key={q.id} className="text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    selectedOptions[q.id] 
                      ? 'bg-green-600 text-white' 
                      : idx < questions.indexOf(currentQuestion)
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-700 text-slate-400'
                  }`}>
                    {selectedOptions[q.id] ? '✓' : idx + 1}
                  </span>
                  <span className={selectedOptions[q.id] ? 'text-green-400' : 'text-slate-300'}>
                    Question {idx + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-slate-700">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
            <Settings size={18} />
            Settings
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            AI
          </div>
          <div>
            <h2 className="font-semibold">AI Study Assistant</h2>
            <p className="text-sm text-gray-500">Online & Ready to Help</p>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-slide-in`}>
              {msg.type === 'bot' && (
                <div className="flex gap-3 max-w-2xl">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 text-white text-sm font-bold">
                    E
                  </div>
                  <div className="bg-gray-100 rounded-lg p-4 text-sm text-gray-800">
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    <div className="flex gap-2 mt-3">
                      <span className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">👍</span>
                      <span className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">👎</span>
                    </div>
                  </div>
                </div>
              )}
              {msg.type === 'user' && (
                <div className="max-w-2xl">
                  <div className="bg-blue-600 text-white rounded-lg p-4 text-sm">
                    {msg.text}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Options Display */}
          {showOptions && (
            <div className="flex justify-start animate-slide-in">
              <div className="max-w-2xl w-full">
                <div className="space-y-2">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleOptionSelect(option.id)}
                      disabled={isLoading}
                      className="w-full text-left px-4 py-3 bg-white border-2 border-blue-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all duration-200 text-sm font-medium text-gray-800 disabled:opacity-50"
                    >
                      {option.text}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-3 max-w-2xl">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 text-white text-sm font-bold">
                  E
                </div>
                <div className="bg-gray-100 rounded-lg p-4">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 p-6 bg-white">
          {!showOptions && !isLoading && messages.filter(m => m.type === 'bot').some(m => m.isQuestion && selectedOptions[m.questionId]) && (
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Ask me anything or type '/' for suggestions..."
                className="flex-1 px-4 py-3 bg-gray-100 rounded-lg outline-none text-sm focus:bg-white focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                <Send size={20} />
              </button>
            </div>
          )}
          <div className="text-xs text-gray-500 text-center">
            {showOptions ? "Select an option to continue" : "AI Assistant is ready to help"}
          </div>
        </div>
      </div>

      {/* Right Sidebar - Info Panel */}
      <div className="w-72 bg-gray-50 border-l border-gray-200 p-6 overflow-y-auto hidden lg:block">
        <h3 className="font-semibold text-gray-900 mb-4">Learning Profile</h3>
        
        <div className="space-y-4">
          <div>
            <p className="text-xs uppercase text-gray-500 font-semibold mb-2">Your Responses</p>
            <div className="space-y-2">
              {Object.entries(selectedOptions).map(([questionId, optionId]) => {
                const q = questions.find(q => q.id === parseInt(questionId))
                const option = q?.options.find(o => o.id === optionId)
                return (
                  <div key={questionId} className="text-sm bg-white rounded-lg p-3 border border-gray-200">
                    <p className="text-gray-600 text-xs mb-1">Q{parseInt(questionId)}</p>
                    <p className="text-gray-900 font-medium">{option?.text}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {Object.keys(selectedOptions).length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-semibold text-blue-900 mb-2">💡 Personalization</p>
              <p className="text-xs text-blue-800">Your learning experience is being customized based on your preferences.</p>
            </div>
          )}

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm font-semibold text-green-900 mb-2">✨ Features</p>
            <ul className="text-xs text-green-800 space-y-1">
              <li>✓ AI-Powered Learning</li>
              <li>✓ Personalized Path</li>
              <li>✓ Interactive Lessons</li>
              <li>✓ Progress Tracking</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
