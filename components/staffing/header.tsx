"use client"

import { Building2 } from "lucide-react"

export function Header() {
  return (
    <div className="w-full bg-primary rounded-t-xl py-8 px-6">
      <div className="flex items-center justify-center gap-3">
        <div className="bg-primary-foreground/20 p-3 rounded-full">
          <Building2 className="h-8 w-8 text-primary-foreground" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground">
            Hospital Staffing Request
          </h1>
          <p className="text-primary-foreground/80 text-sm md:text-base mt-1">
            Request qualified medical staff instantly
          </p>
        </div>
      </div>
    </div>
  )
}
