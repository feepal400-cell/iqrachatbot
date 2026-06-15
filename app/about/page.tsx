import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, GraduationCap, FileText, CheckCircle2 } from 'lucide-react'
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-16 px-4">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-3xl shadow-xl mb-4">
            <BookOpen className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Iqra University Guider
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            This AI-powered assistant is designed to help Iqra University students instantly find answers about academic policies, admission requirements, and university regulations. Built with advanced Retrieval-Augmented Generation (RAG) technology for accurate, official responses.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Card 1 */}
          <Card className="border border-gray-100 shadow-xl rounded-[2rem] bg-white overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <CardHeader className="bg-blue-50/50 border-b border-gray-50 p-8 pb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-2xl text-blue-600">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl font-semibold text-gray-800">What You Can Ask</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <ul className="space-y-4">
                {[
                  "Admission requirements for all programs",
                  "Grading system and CGPA calculations",
                  "Registration and course enrollment",
                  "Examination rules and procedures",
                  "Attendance requirements",
                  "Scholarship opportunities",
                  "Disciplinary policies",
                  "Thesis and research requirements"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <CheckCircle2 className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Card 2 */}
          <Card className="border border-gray-100 shadow-xl rounded-[2rem] bg-white overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <CardHeader className="bg-purple-50/50 border-b border-gray-50 p-8 pb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 rounded-2xl text-purple-600">
                  <Users className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl font-semibold text-gray-800">How It Works</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <ul className="space-y-4">
                {[
                  "Ask questions in natural language",
                  "Get instant, accurate responses",
                  "Information sourced directly from official documents",
                  "Available 24/7 for your convenience",
                  "No registration required to use"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <CheckCircle2 className="h-5 w-5 text-purple-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

        </div>

        {/* Coverage Areas Section */}
        <Card className="border border-gray-100 shadow-xl rounded-[2rem] bg-white overflow-hidden">
          <CardHeader className="p-8 border-b border-gray-50 text-center">
            <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-2xl text-indigo-600 mb-4">
              <FileText className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl font-semibold text-gray-800">Coverage Areas</CardTitle>
          </CardHeader>
          <CardContent className="p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-10">
              
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900 border-b pb-2">Admissions</h4>
                <ul className="space-y-3">
                  {["Bachelor's Programs", "Master's Programs", "M.Phil Programs", "PhD Programs"].map((item, i) => (
                    <li key={i} className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900 border-b pb-2">Academic Life</h4>
                <ul className="space-y-3">
                  {["Registration Process", "Course Requirements", "Grading System", "Academic Progression"].map((item, i) => (
                    <li key={i} className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900 border-b pb-2">Student Services</h4>
                <ul className="space-y-3">
                  {["Scholarships", "Internship Requirements", "Research Guidelines", "Disciplinary Policies"].map((item, i) => (
                    <li key={i} className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center pt-8 pb-12">
          <Link href="/">
            <Button size="lg" className="rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white shadow-xl transition-all hover:scale-105 active:scale-95 px-10 py-6 text-lg font-semibold">
              Start Chatting Now
            </Button>
          </Link>
        </div>

      </div>
    </div>
  )
}