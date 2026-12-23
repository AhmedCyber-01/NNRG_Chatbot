import { knowledgeBase } from "./knowledge-base"

export const quickLinks = [
  {
    id: "ug-programs",
    text: "UG Programs",
    emoji: "🎓",
    question: "What UG programs does NNRG offer?",
    answer: knowledgeBase.academics["ug programs"],
  },
  {
    id: "pg-programs",
    text: "PG Programs",
    emoji: "📚",
    question: "What PG programs does NNRG offer?",
    answer: knowledgeBase.academics["pg programs"],
  },
  {
    id: "fee-structure",
    text: "Fee Structure",
    emoji: "💰",
    question: "What is the fee structure?",
    answer: knowledgeBase.academics["fee structure"],
  },
  {
    id: "campus-life",
    text: "Campus Life",
    emoji: "🏫",
    question: "Tell me about campus life",
    answer: knowledgeBase.facilities.campus,
  },
  {
    id: "contact-us",
    text: "Contact Us",
    emoji: "📞",
    question: "How can I contact NNRG?",
    answer: knowledgeBase.general.contact,
  },
  {
    id: "admissions",
    text: "Admissions",
    emoji: "📝",
    question: "What is the admission procedure?",
    answer: knowledgeBase.admissions.procedure,
  },
  {
    id: "placements",
    text: "Placements",
    emoji: "💼",
    question: "Tell me about placements",
    answer: knowledgeBase.facilities.placements,
  },
]
