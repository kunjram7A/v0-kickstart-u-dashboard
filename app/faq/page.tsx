"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FAQItem {
  id: number
  question: string
  answer: string
  category: string
}

const defaultFAQs: FAQItem[] = [
  {
    id: 1,
    question: "What are the hostel timings?",
    answer:
      "Most hostels have entry timings until 10:30 PM on weekdays and 11:00 PM on weekends. Some hostels may have different timings, so check with your specific hostel administration.",
    category: "Accommodation",
  },
  {
    id: 2,
    question: "How do I apply for a library card?",
    answer:
      "Visit the library with your student ID, fill out the application form, and submit a passport-size photograph. The library card will be issued within 2-3 working days.",
    category: "Academic",
  },
  {
    id: 3,
    question: "What are the mess timings?",
    answer:
      "Mess timings are typically: Breakfast 7:30-9:30 AM, Lunch 12:00-2:00 PM, Snacks 4:00-6:00 PM, Dinner 7:30-9:30 PM.",
    category: "Food",
  },
  {
    id: 4,
    question: "How can I get transport information?",
    answer:
      "University buses run every 30 minutes during peak hours. You can check the transport schedule on the university app or contact the transport office.",
    category: "Transport",
  },
]

export default function FAQPage() {
  const [faqItems, setFAQItems] = useState<FAQItem[]>(defaultFAQs)
  const [universityName, setUniversityName] = useState("")
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const savedFAQs = localStorage.getItem("kickstartu_faqs")
    if (savedFAQs) {
      setFAQItems(JSON.parse(savedFAQs))
    }
  }, [])

  const generateAnswer = () => {
    if (!universityName.trim() || !question.trim()) {
      setAnswer("Please provide both university name and your question.")
      return
    }

    setIsLoading(true)

    // Simulate API call delay
    setTimeout(() => {
      const questionLower = question.toLowerCase()
      let foundAnswer = ""

      for (const faq of faqItems) {
        if (
          questionLower.includes(faq.question.toLowerCase().split(" ").slice(0, 3).join(" ")) ||
          faq.question.toLowerCase().includes(questionLower.split(" ").slice(0, 3).join(" "))
        ) {
          foundAnswer = faq.answer
          break
        }
      }

      // Check for keyword matches in common topics
      const commonTopics = {
        hostel:
          "Hostel timings are typically: Entry - 6:00 AM to 11:00 PM on weekdays, 6:00 AM to 12:00 AM on weekends. Late entry requires permission from the warden.",
        library:
          "Library is open from 8:00 AM to 10:00 PM on weekdays and 9:00 AM to 8:00 PM on weekends. 24/7 access is available during exam periods.",
        mess: "Mess timings: Breakfast 7:30-9:30 AM, Lunch 12:00-2:00 PM, Snacks 4:00-6:00 PM, Dinner 7:30-9:30 PM.",
        fee: "Fee structure varies by course. Please contact the accounts office or check the official university website for detailed fee information.",
        admission:
          "Admission process includes entrance exam, document verification, and counseling. Check the admissions portal for specific requirements and dates.",
        placement:
          "Placement statistics are updated annually. The placement cell provides detailed reports with company-wise and branch-wise placement data.",
        campus:
          "Campus facilities include library, sports complex, medical center, cafeteria, computer labs, auditorium, and recreational areas.",
        exam: "Exam schedules are published on the academic portal 2 weeks before exams. Mid-term and final exams are conducted as per the academic calendar.",
        transport:
          "University buses run every 30 minutes during peak hours. You can check the transport schedule on the university app or contact the transport office.",
      }

      if (!foundAnswer) {
        for (const [keyword, response] of Object.entries(commonTopics)) {
          if (questionLower.includes(keyword)) {
            foundAnswer = response
            break
          }
        }
      }

      if (!foundAnswer) {
        // Generic response for unmatched questions
        foundAnswer = `Thank you for your question about ${universityName}. For specific information about "${question}", I recommend contacting the university administration directly or checking the official university website. You can also reach out to the student helpdesk for detailed assistance.`
      }

      setAnswer(foundAnswer)
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-balance mb-2">University FAQ Bot</h1>
          </div>

          {/* Question Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">❓ Ask a Question</CardTitle>
              <p className="text-muted-foreground">Get verified answers for common university-related questions.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label htmlFor="university" className="block text-sm font-medium mb-2">
                  University Name
                </label>
                <Input
                  id="university"
                  placeholder="e.g., Placeholder University"
                  value={universityName}
                  onChange={(e) => setUniversityName(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="question" className="block text-sm font-medium mb-2">
                  Your Question
                </label>
                <Textarea
                  id="question"
                  placeholder="e.g., What are the hostel timings?"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  rows={4}
                />
              </div>

              <Button onClick={generateAnswer} disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? "Getting Answer..." : "Get Answer"}
              </Button>
            </CardContent>
          </Card>

          {/* Answer Display */}
          {answer && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">💡 Answer</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">
                    Question about: <span className="font-medium">{universityName}</span>
                  </p>
                  <p className="leading-relaxed">{answer}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {faqItems.length > 0 && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>📚 Frequently Asked Questions</CardTitle>
                <p className="text-muted-foreground">Browse common questions and answers:</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {faqItems.map((faq) => (
                    <div key={faq.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-sm">{faq.question}</h3>
                        <span className="text-xs bg-muted px-2 py-1 rounded">{faq.category}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Common Questions */}
          <Card>
            <CardHeader>
              <CardTitle>💭 Common Topics</CardTitle>
              <p className="text-muted-foreground">Try asking about these topics:</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  "Hostel timings",
                  "Library hours",
                  "Mess timings",
                  "Fee structure",
                  "Admission process",
                  "Campus facilities",
                  "Exam schedule",
                  "Transport info",
                  "Placement statistics",
                ].map((topic) => (
                  <Button
                    key={topic}
                    variant="outline"
                    size="sm"
                    onClick={() => setQuestion(`What are the ${topic.toLowerCase()}?`)}
                    className="justify-start text-left h-auto py-2 px-3"
                  >
                    {topic}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
