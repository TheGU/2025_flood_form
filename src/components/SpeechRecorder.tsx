"use client"

import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Button } from "@/components/ui/button"
import { Mic, MicOff, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface SpeechRecorderProps {
  onTranscript: (text: string) => void
  isProcessing?: boolean
}

export function SpeechRecorder({ onTranscript, isProcessing = false }: SpeechRecorderProps) {
  const [isRecording, setIsRecording] = useState(false)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).webkitSpeechRecognition) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = 'th-TH'

      recognition.onresult = (event: any) => {
        let finalTranscript = ''
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript
          }
        }
        if (finalTranscript) {
          // Pass only the new chunk, let parent handle accumulation
          onTranscript(finalTranscript)
        }
      }

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error)
        setIsRecording(false)
      }

      recognition.onend = () => {
        if (isRecording) {
          recognition.start()
        } else {
          setIsRecording(false)
        }
      }

      recognitionRef.current = recognition
    }
  }, [onTranscript, isRecording])

  const toggleRecording = useCallback(() => {
    if (isRecording) {
      recognitionRef.current?.stop()
      setIsRecording(false)
    } else {
      recognitionRef.current?.start()
      setIsRecording(true)
    }
  }, [isRecording])

  return (
    <div className="flex flex-col items-center gap-4 p-4 border rounded-lg bg-background shadow-sm">
      <div className="text-sm font-medium text-muted-foreground">
        {isRecording ? "กำลังฟัง..." : "กดเพื่อเริ่มบันทึกเสียง"}
      </div>

      <Button
        variant={isRecording ? "destructive" : "default"}
        size="lg"
        className={cn("h-16 w-16 rounded-full transition-all duration-300", isRecording && "animate-pulse")}
        onClick={toggleRecording}
        disabled={isProcessing}
      >
        {isProcessing ? (
          <Loader2 className="h-8 w-8 animate-spin" />
        ) : isRecording ? (
          <MicOff className="h-8 w-8" />
        ) : (
          <Mic className="h-8 w-8" />
        )}
      </Button>
    </div>
  )
}
