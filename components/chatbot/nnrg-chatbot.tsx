"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import Image from "next/image"
import "./chatbot.css"
import { answerQuery } from "@/lib/chatbot/engine"
import { quickLinks } from "@/lib/chatbot/quick-links"

interface Message {
  type: "user" | "bot"
  text: string
}

const welcomeMessage: Message = {
  type: "bot",
  text: "👋 Hi! I'm your NNRG Virtual Assistant. I'm here to help with information about our college, programs, facilities, and more. How can I help you today?",
}

const fallbackReply =
  "I don't have specific information about that right now. You can find more details at https://nnrg.edu.in/ or contact the college office directly."

async function getAIReply(message: string, history: Message[]): Promise<string> {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history: history.slice(-6) }),
    })
    if (!response.ok) return fallbackReply
    const data = await response.json()
    return data.reply || fallbackReply
  } catch {
    return fallbackReply
  }
}

// Turns URLs into links. Everything else stays plain text, so a message can
// never add HTML to the page.
function formatMessage(text: string): ReactNode[] {
  return text.split(/(https?:\/\/[^\s]*[^\s.,!?)])/g).map((part, index) =>
    index % 2 === 1 ? (
      <a key={index} href={part} target="_blank" rel="noopener noreferrer">
        {part}
      </a>
    ) : (
      part
    ),
  )
}

export default function NNRGChatbot() {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [showChatBubble, setShowChatBubble] = useState(true)
  const [messages, setMessages] = useState<Message[]>([welcomeMessage])
  const [inputValue, setInputValue] = useState("")
  const [isThinking, setIsThinking] = useState(false)
  const chatBodyRef = useRef<HTMLDivElement>(null)
  // Goes up on every reset, so a reply to an old chat is dropped.
  const chatId = useRef(0)

  // Scroll to the newest message
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight
    }
  }, [messages, isThinking])

  // Hide the greeting bubble after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowChatBubble(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  const resetChat = () => {
    chatId.current += 1
    setMessages([welcomeMessage])
    setIsThinking(false)
  }

  const ask = async (question: string, getReply: () => Promise<string>) => {
    if (isThinking) return
    const currentChat = chatId.current
    setMessages((prev) => [...prev, { type: "user", text: question }])
    setIsThinking(true)
    const reply = await getReply()
    if (currentChat !== chatId.current) return
    setMessages((prev) => [...prev, { type: "bot", text: reply }])
    setIsThinking(false)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const question = inputValue.trim()
    if (!question || isThinking) return
    setInputValue("")
    void ask(question, async () => {
      const result = answerQuery(question)
      return result.type === "ask-ai" ? getAIReply(question, messages) : result.text
    })
  }

  return (
    <>
      {/* Chat Widget */}
      <div className={`chat-widget ${isChatOpen ? "chat-open" : "chat-hidden"}`}>
        {/* Chat Header */}
        <div className="chat-header">
          <div className="header-content">
            <div className="avatar">
              <Image src="/images/nnrg-logo-small.png" alt="NNRG" width={36} height={36} className="avatar-img" />
            </div>
            <div className="header-text">
              <span className="header-title">NNRG Assistant</span>
              <span className="header-status">Online</span>
            </div>
          </div>
          <div className="header-actions">
            <button className="icon-button" title="Reset conversation" aria-label="Reset conversation" onClick={resetChat}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
             >
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                <path d="M3 3v5h5"></path>
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path>
                <path d="M16 21h5v-5"></path>
              </svg>
            </button>
            <button className="icon-button" aria-label="Close chat" onClick={() => setIsChatOpen(false)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
             >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="quick-links">
          {quickLinks.map((link) => (
            <button key={link.id} className="quick-link-button" disabled={isThinking} onClick={() => ask(link.question, async () => link.answer)}>
              <span className="quick-link-icon">{link.emoji}</span>
              <span>{link.text}</span>
            </button>
          ))}
        </div>

        {/* Chat Messages */}
        <div className="chat-messages" ref={chatBodyRef}>
          {messages.map((message, index) => (
            <div key={index} className={`message ${message.type}`}>
              {message.type === "bot" && (
                <div className="bot-avatar">
                  <Image
                    src="/images/nnrg-logo-small.png"
                    alt="NNRG"
                    width={28}
                    height={28}
                    className="bot-avatar-img"
                  />
                </div>
              )}
              <div className="message-content" style={{ whiteSpace: "pre-line" }}>
                {formatMessage(message.text)}
              </div>
            </div>
          ))}

          {isThinking && (
            <div className="message bot">
              <div className="bot-avatar">
                <Image src="/images/nnrg-logo-small.png" alt="NNRG" width={28} height={28} className="bot-avatar-img" />
              </div>
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
        </div>

        {/* Chat Footer */}
        <div className="chat-footer">
          <form onSubmit={handleSubmit} className="input-container">
            <input
              type="text"
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              maxLength={500}
              aria-label="Your message"
            />
            <button className="send-button" type="submit" aria-label="Send message" disabled={!inputValue.trim() || isThinking}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
             >
                <path d="m22 2-7 20-4-9-9-4Z"></path>
                <path d="M22 2 11 13"></path>
              </svg>
            </button>
          </form>
          <p className="disclaimer">
            This AI assistant provides general information. For specific inquiries, please contact NNRG directly.
          </p>
        </div>
      </div>

      {/* Chat Toggle Button with Message Bubble */}
      <div className="chat-toggle-container">
        {showChatBubble && !isChatOpen && <div className="chat-bubble">👋 Hi! How can I help you today?</div>}
        <button className="chat-toggle-btn" onClick={() => setIsChatOpen(!isChatOpen)} aria-label="Toggle chat">
          <div className="chat-toggle-pulse"></div>
          <div className="chat-toggle-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
           >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </div>
        </button>
      </div>
    </>
  )
}
