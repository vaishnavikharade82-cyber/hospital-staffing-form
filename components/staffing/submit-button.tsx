"use client"

import { Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SubmitButtonProps {
  isLoading: boolean
  onClick: () => void
}

export function SubmitButton({ isLoading, onClick }: SubmitButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={isLoading}
      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-base rounded-lg transition-all duration-200 hover:shadow-lg disabled:opacity-70"
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Submitting...
        </>
      ) : (
        <>
          <Send className="mr-2 h-5 w-5" />
          Send Staffing Request
        </>
      )}
    </Button>
  )
}
