"use client"

import { useState, useEffect } from "react"
import { SpeechRecorder } from "@/components/SpeechRecorder"
import { FloodReportForm } from "@/components/FloodReportForm"
import { FloodReportValues } from "@/lib/schema"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"

// Shadcn usually installs use-toast in hooks/use-toast or components/ui/use-toast
// I'll assume standard shadcn structure or just use alert if it fails.
// Actually, shadcn init usually adds a Toaster. I should check if I added it.
// I didn't add 'toast' component. I'll just use console/alert for now or add it later.
// Let's use simple alert for now to be safe.

export default function Home() {
  const [transcript, setTranscript] = useState("")
  const [extractedData, setExtractedData] = useState<Partial<FloodReportValues> | null>(null)
  const [isExtracting, setIsExtracting] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleTranscriptChange = (newText: string) => {
    setTranscript(prev => {
      const updated = prev + (prev ? ' ' : '') + newText
      localStorage.setItem('flood_report_transcript', updated)
      return updated
    })
  }

  // Autosave extractedData
  useEffect(() => {
    if (extractedData) {
      localStorage.setItem('flood_report_data', JSON.stringify(extractedData))
    }
  }, [extractedData])

  // Load draft on mount
  useState(() => {
    if (typeof window !== 'undefined') {
      const savedTranscript = localStorage.getItem('flood_report_transcript')
      if (savedTranscript) setTranscript(savedTranscript)

      const savedData = localStorage.getItem('flood_report_data')
      if (savedData) {
        try {
          setExtractedData(JSON.parse(savedData))
        } catch (e) {
          console.error("Failed to parse saved data", e)
        }
      }
    }
  })

  const handleReset = () => {
    if (confirm("คุณต้องการล้างข้อมูลทั้งหมดใช่หรือไม่?")) {
      setTranscript("")
      setExtractedData(null)
      localStorage.removeItem('flood_report_transcript')
      localStorage.removeItem('flood_report_data')
      window.location.reload()
    }
  }

  const handleExtract = async () => {
    if (!transcript) return
    setIsExtracting(true)
    try {
      const response = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      })

      if (!response.ok) throw new Error("Extraction failed")

      const data = await response.json()
      setExtractedData(data)
    } catch (error) {
      console.error(error)
      alert("เกิดข้อผิดพลาดในการประมวลผลข้อมูล")
    } finally {
      setIsExtracting(false)
    }
  }

  const handleSubmit = async (data: FloodReportValues) => {
    setIsSubmitting(true)
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, rawTranscript: transcript }),
      })

      if (!response.ok) throw new Error("Submission failed")

      alert("บันทึกข้อมูลเรียบร้อยแล้ว")

      // Reset everything
      setTranscript("")
      setExtractedData(null)
      localStorage.removeItem('flood_report_transcript')
      localStorage.removeItem('flood_report_data')
      window.location.reload()

    } catch (error) {
      console.error(error)
      alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Thai PBS Flood Report Assistant</h1>
            <p className="text-muted-foreground">ระบบช่วยรับแจ้งเหตุอุทกภัย (Voice-to-Form)</p>
          </div>
          <Button variant="outline" onClick={handleReset} className="text-red-600 hover:text-red-700 hover:bg-red-50">
            ล้างข้อมูล (Reset)
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Recorder & Transcript */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>รับฟังเสียง</CardTitle>
                <CardDescription>กดปุ่มเพื่อเริ่มฟังและถอดความ</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <SpeechRecorder onTranscript={handleTranscriptChange} isProcessing={isExtracting} />

                <div className="space-y-2">
                  <h3 className="font-semibold">ข้อความที่ถอดได้ (แก้ไขได้)</h3>
                  <Textarea
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    className="min-h-[200px] max-h-[500px] text-sm"
                    placeholder="ข้อความที่ถอดได้จะปรากฏที่นี่..."
                  />
                  <Button
                    onClick={handleExtract}
                    disabled={!transcript || isExtracting}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                  >
                    <Sparkles className="mr-2 h-4 w-4" />
                    {isExtracting ? "กำลังประมวลผล..." : "ประมวลผลด้วย AI"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-8">
            <FloodReportForm
              extractedData={extractedData}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
