import assert from "node:assert/strict"
import { test } from "node:test"
import { answerQuery, hasWord } from "../lib/chatbot/engine"
import { knowledgeBase as kb, labs, syllabi } from "../lib/chatbot/knowledge-base"

const cases: [question: string, answer: string][] = [
  ["What is the fee structure?", kb.academics["fee structure"]],
  ["fees for the cse course", kb.academics["fee structure"]],
  ["hi, what is the hostel fee?", kb.academics["fee structure"]],
  ["I want to know about placements", kb.facilities.placements],
  ["admission date?", kb.admissions.procedure],
  ["library timings", kb.facilities.library],
  ["is there a college bus", kb.facilities.transport],
  ["who is the hod of cse", kb.hod.cse],
  ["who is the HOD of pharmacy?", kb.hod.pharma],
  ["tell me about the civil department", kb.departments.civil],
  ["who is the principal", kb.about.principal],
  ["where is nnrg", kb.college["where is nnrg"]],
  ["What PG programs does NNRG offer?", kb.academics["pg programs"]],
  ["os syllabus", syllabi["operating systems"]],
  ["os", syllabi["operating systems"]],
  ["ML syllabus please", syllabi["machine learning"]],
  ["m1 syllabus", syllabi.m1],
  ["syllabus for first year first semester", syllabi["first year first semester"]],
  ["os lab syllabus", labs["operating systems lab"]],
  ["ds lab", labs["data structures lab"]],
]

for (const [question, expected] of cases) {
  test(`answers "${question}"`, () => {
    assert.deepEqual(answerQuery(question), { type: "answer", text: expected })
  })
}

test("matches whole words only", () => {
  assert.equal(hasWord("which one", "hi"), false)
  assert.equal(hasWord("i want to know", "now"), false)
  assert.equal(hasWord("all fees", "fee"), true)
})

test("greets, and uses the style of the current message", () => {
  const formal = answerQuery("hello")
  const bro = answerQuery("hello bro")
  assert.ok(formal.type === "answer" && formal.text.startsWith("👋 Hi there!"))
  assert.ok(bro.type === "answer" && bro.text.includes("bro"))
})

test("gives the date and time only when asked", () => {
  const now = new Date(2026, 0, 5, 10, 30)
  const date = answerQuery("what is today's date?", now)
  const time = answerQuery("what time is it?", now)
  assert.ok(date.type === "answer" && date.text.includes("January"))
  assert.ok(time.type === "answer" && time.text.includes("10:30"))
})

test("sends unknown college questions to the AI and refuses other topics", () => {
  assert.equal(answerQuery("how strict is attendance at the college").type, "ask-ai")
  assert.equal(answerQuery("which planet is the biggest").type, "off-topic")
})
