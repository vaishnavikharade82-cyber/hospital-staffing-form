"use client"

import { ShieldCheck, Zap, Headphones } from "lucide-react"

export function InfoBanner() {
  return (
    <div className="bg-secondary rounded-lg p-4 border border-border">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm">
        <div className="flex items-center gap-2 text-secondary-foreground">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <span className="font-medium">Verified Staff</span>
        </div>
        <div className="hidden sm:block w-px h-5 bg-border" />
        <div className="flex items-center gap-2 text-secondary-foreground">
          <Zap className="h-5 w-5 text-primary" />
          <span className="font-medium">Fast Allocation</span>
        </div>
        <div className="hidden sm:block w-px h-5 bg-border" />
        <div className="flex items-center gap-2 text-secondary-foreground">
          <Headphones className="h-5 w-5 text-primary" />
          <span className="font-medium">24/7 Support</span>
        </div>
      </div>
    </div>
  )
}
