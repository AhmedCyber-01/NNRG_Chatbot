import { knowledgeBase, labs, personalityResponses, syllabi, type UserStyle } from "./knowledge-base"

// Short names and other spellings for subjects. The value is a key in `syllabi`.
const subjectAliases: Record<string, string> = {
  os: "operating systems",
  "operating system": "operating systems",
  ds: "data structures",
  dsa: "data structures",
  "data structure": "data structures",
  database: "dbms",
  "database management systems": "dbms",
  cn: "computer networks",
  "computer network": "computer networks",
  wt: "web technologies",
  "web technology": "web technologies",
  ml: "machine learning",
  ai: "artificial intelligence",
  se: "software engineering",
  cd: "compiler design",
  cns: "cryptography and network security",
  crypto: "cryptography and network security",
  cryptography: "cryptography and network security",
  "network security": "cryptography and network security",
  algo: "design and analysis of algorithms",
  algorithms: "design and analysis of algorithms",
  daa: "design and analysis of algorithms",
  dm: "data mining",
  cc: "cloud computing",
  cloud: "cloud computing",
  flat: "formal languages",
  toc: "formal languages",
  automata: "formal languages",
  chem: "chemistry",
  maths1: "m1",
  math1: "m1",
  mathematics1: "m1",
  "maths 1": "m1",
  "mathematics 1": "m1",
  "mathematics i": "m1",
  maths2: "m2",
  math2: "m2",
  mathematics2: "m2",
  "maths 2": "m2",
  "mathematics 2": "m2",
  "mathematics ii": "m2",
  cs: "course structure",
  cse: "course structure",
}

const labAliases: Record<string, string> = {
  "os lab": "operating systems lab",
  "operating system lab": "operating systems lab",
  "database lab": "dbms lab",
  "database management lab": "dbms lab",
  "database management systems lab": "dbms lab",
  "ds lab": "data structures lab",
  "dsa lab": "data structures lab",
  "data structure lab": "data structures lab",
  "wt lab": "web technologies lab",
  "web lab": "web technologies lab",
  "cn lab": "computer networks lab",
  "networks lab": "computer networks lab",
  "ml lab": "machine learning lab",
  "cd lab": "compiler design lab",
  "compiler lab": "compiler design lab",
  "cns lab": "cryptography and network security lab",
  "crypto lab": "cryptography lab",
  "network security lab": "cryptography and network security lab",
  "se lab": "software engineering lab",
}

const syllabusWords = [
  "syllabus",
  "sylabus",
  "sylabs",
  "curriculum",
  "ciriculum",
  "curiculum",
  "course",
  "subject",
  "topic",
  "unit",
  "chapter",
  "study plan",
  "semester",
]

// Checked in order, so specific topics come before general ones.
const topics: { words: string[]; answer: string }[] = [
  {
    words: ["fee", "cost", "payment", "expense", "tuition", "price"],
    answer: knowledgeBase.academics["fee structure"],
  },
  {
    words: ["hostel", "accommodation", "dorm", "dormitory", "residence"],
    answer: knowledgeBase.facilities["hostel accommodation"],
  },
  {
    words: ["bus", "buses", "transport", "transportation", "commute", "shuttle"],
    answer: knowledgeBase.facilities.transport,
  },
  { words: ["eligibility", "eligible"], answer: knowledgeBase.admissions.eligibility },
  {
    words: ["admission", "enrollment", "joining", "apply", "application", "register", "registration"],
    answer: knowledgeBase.admissions.procedure,
  },
  {
    words: ["placement", "job", "career", "recruitment", "recruiter", "hiring", "internship"],
    answer: knowledgeBase.facilities.placements,
  },
  { words: ["library", "book", "journal", "reading room"], answer: knowledgeBase.facilities.library },
  { words: ["cafeteria", "canteen", "food", "mess", "dining", "eat"], answer: knowledgeBase.facilities.cafeteria },
  {
    words: ["anti-ragging", "anti ragging", "ragging", "bullying", "harassment", "safety", "security"],
    answer: knowledgeBase.facilities["anti-ragging"],
  },
  {
    words: ["medical", "health", "doctor", "clinic", "hospital", "ambulance"],
    answer: knowledgeBase.facilities["medical facilities"],
  },
  { words: ["wifi", "wi-fi", "internet"], answer: knowledgeBase.facilities["wi-fi campus"] },
  {
    words: ["sport", "game", "athletics", "gym", "fitness", "cricket", "basketball", "volleyball", "badminton"],
    answer: knowledgeBase.facilities.sports,
  },
  { words: ["lab", "laboratory", "laboratories"], answer: knowledgeBase.facilities.labs },
  { words: ["event", "fest", "celebration", "competition"], answer: knowledgeBase.events.upcoming },
]

const departmentWords: Record<string, string[]> = {
  cse: ["cse", "computer science"],
  ece: ["ece", "electronics"],
  eee: ["eee", "electrical"],
  mech: ["mech", "mechanical"],
  civil: ["civil"],
  mba: ["mba", "management sciences"],
  pharma: ["pharma", "pharmacy"],
}

const relatedWords = [
  "nnrg",
  "nalla",
  "college",
  "campus",
  "faculty",
  "student",
  "class",
  "lecture",
  "lecturer",
  "exam",
  "semester",
  "degree",
  "btech",
  "b.tech",
  "mtech",
  "m.tech",
  "scholarship",
  "professor",
  "teacher",
  "staff",
  "study",
  "education",
  "university",
  "academic",
  "school",
  "attendance",
  "jntuh",
  "result",
  ...syllabusWords,
]

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

// Matches whole words only (with an optional plural "s"), so "hi" is not found
// inside "which" and "now" is not found inside "know".
export function hasWord(query: string, word: string): boolean {
  return new RegExp(`(?<![a-z0-9])${escapeRegExp(word)}s?(?![a-z0-9])`, "i").test(query)
}

const hasAny = (query: string, words: string[]) => words.some((word) => hasWord(query, word))

// Longest match wins, so "first year first semester" beats "first year".
function longestMatch(query: string, words: string[]): string | undefined {
  return words.filter((word) => hasWord(query, word)).sort((a, b) => b.length - a.length)[0]
}

const normalise = (query: string) =>
  query
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/\blaborator(y|ies)\b/g, "lab")
    .replace(/[?!,;]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()

export function detectUserStyle(query: string): UserStyle {
  if (hasAny(query, ["bro", "dude", "yo"])) return "bro"
  if (hasAny(query, ["sup", "hey", "hiya", "wassup", "what's up", "whats up"])) return "casual"
  return "formal"
}

function findLab(query: string): string | null {
  const match = longestMatch(query, [...Object.keys(labs), ...Object.keys(labAliases)])
  return match ? labs[labAliases[match] ?? match] : null
}

function findSyllabus(query: string): string | null {
  const names = [...Object.keys(syllabi), ...Object.keys(subjectAliases)]
  const exact = names.find((name) => name === query)
  if (!exact && !hasAny(query, syllabusWords)) {
    // Full subject names are clear on their own. Short ones like "ai" are not.
    const fullName = longestMatch(query, Object.keys(syllabi))
    return fullName ? syllabi[fullName] : null
  }
  const match = exact ?? longestMatch(query, names)
  if (match) return syllabi[subjectAliases[match] ?? match]
  if (hasAny(query, ["syllabus", "sylabus", "sylabs", "curriculum", "ciriculum", "curiculum"])) {
    return "I can provide syllabus information for courses like Operating Systems (OS), Data Structures (DS), DBMS, Mathematics (M1/M2), Chemistry, Formal Languages (FLAT/TOC), Web Technologies, Computer Networks, Machine Learning, Artificial Intelligence, and more. Please tell me which course you're interested in."
  }
  return null
}

function findDateOrTime(query: string, now: Date): string | null {
  if (/\btoday'?s date\b|\bcurrent date\b|\bwhat day is (it|today)\b|\bwhat('s| is) (the )?date( today| now)?$/.test(query)) {
    return `📅 Today's date is ${now.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`
  }
  if (/\bcurrent time\b|\bwhat time is it\b|\btime now\b|\bwhat('s| is) the time( now)?$/.test(query)) {
    return `🕒 The current time is ${now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`
  }
  return null
}

function findPrograms(query: string): string | null {
  const isPg = hasAny(query, ["pg", "postgraduate", "post graduate", "mtech", "m.tech", "masters"])
  const isUg = hasAny(query, ["ug", "undergraduate", "under graduate", "btech", "b.tech"])
  const asksForList =
    hasAny(query, ["program", "programme", "course", "degree"]) &&
    (hasAny(query, ["offer", "offered", "available", "have", "provide", "list", "program", "programme"]) || isPg || isUg)
  if (!asksForList && !isPg) return null
  if (isPg) return knowledgeBase.academics["pg programs"]
  if (isUg) return knowledgeBase.academics["ug programs"]
  return `${knowledgeBase.academics["ug programs"]}\n\n${knowledgeBase.academics["pg programs"]}`
}

function findDepartment(query: string): string | null {
  const department = Object.keys(departmentWords).find((key) => hasAny(query, departmentWords[key]))
  if (hasAny(query, ["hod", "head of department", "department head", "head"])) {
    return department
      ? knowledgeBase.hod[department]
      : "Please tell me which department you mean: CSE, ECE, EEE, Mechanical, Civil, MBA or Pharmacy."
  }
  if (department) return knowledgeBase.departments[department]
  if (hasAny(query, ["department", "branch", "branches", "stream"])) return knowledgeBase.about.departments
  return null
}

function findCollegeInfo(query: string): string | null {
  if (hasAny(query, ["contact", "phone", "email", "call"])) return knowledgeBase.general.contact
  if (hasAny(query, ["location", "located", "address"])) return knowledgeBase.general.location
  for (const role of ["dean", "director", "principal", "chairman", "vision", "mission"]) {
    if (hasWord(query, role)) return knowledgeBase.about[role]
  }
  const collegeQuestion = longestMatch(query, Object.keys(knowledgeBase.college))
  if (collegeQuestion) return knowledgeBase.college[collegeQuestion]
  if (query === "nnrg" || query === "what is nnrg") return knowledgeBase.about.nnrg
  if (hasAny(query, ["campus", "facility", "facilities"])) return knowledgeBase.facilities.campus
  return null
}

function findSmallTalk(query: string, style: UserStyle): string | null {
  const personality = personalityResponses.personality[style]
  const question = longestMatch(query, Object.keys(personality))
  if (question) return personality[question]

  // A long message that happens to start with "hi" is a question, not a greeting.
  if (query.split(" ").length > 4) return null
  const greetings = personalityResponses.greetings[style]
  const greeting = longestMatch(query, Object.keys(greetings))
  return greeting ? greetings[greeting] : null
}

export type EngineResult = { type: "answer"; text: string } | { type: "ask-ai" } | { type: "off-topic"; text: string }

const offTopic: Record<UserStyle, string> = {
  bro: "Sorry bro, I was built specifically to answer questions about NNRG college. Try asking me about our programs, campus, or facilities instead!",
  casual:
    "Sorry, I was built specifically to answer questions about NNRG college. Try asking me about our programs, campus, or facilities instead!",
  formal:
    "I apologize, but I was developed specifically to provide information about NNRG college. Please feel free to ask me about our academic programs, campus facilities, admissions process, or any other NNRG-related topics.",
}

export function answerQuery(rawQuery: string, now: Date = new Date()): EngineResult {
  const query = normalise(rawQuery)
  const style = detectUserStyle(query)
  const topic = topics.find(({ words }) => hasAny(query, words))

  const text =
    (/^(thanks|thank you)\b/.test(query) ? findSmallTalk(query, style) : null) ??
    findDateOrTime(query, now) ??
    findLab(query) ??
    // "fees for the cse course" is about fees, so a known topic beats a loose course match.
    (hasWord(query, "syllabus") || !topic ? (findPrograms(query) ?? findSyllabus(query)) : null) ??
    topic?.answer ??
    findDepartment(query) ??
    findCollegeInfo(query) ??
    findSmallTalk(query, style)

  if (text) return { type: "answer", text }
  if (hasAny(query, relatedWords)) return { type: "ask-ai" }
  return { type: "off-topic", text: offTopic[style] }
}
