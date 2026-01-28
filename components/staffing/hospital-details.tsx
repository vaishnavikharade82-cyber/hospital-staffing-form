"use client"

import { Building, MapPin, User, Phone } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface HospitalDetailsProps {
  hospitalName: string
  setHospitalName: (value: string) => void
  location: string
  setLocation: (value: string) => void
  contactPerson: string
  setContactPerson: (value: string) => void
  contactNumber: string
  setContactNumber: (value: string) => void
}

export function HospitalDetails({
  hospitalName,
  setHospitalName,
  location,
  setLocation,
  contactPerson,
  setContactPerson,
  contactNumber,
  setContactNumber,
}: HospitalDetailsProps) {
  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
        <Building className="h-5 w-5 text-primary" />
        Hospital Details
      </h2>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="hospitalName" className="text-sm font-medium text-foreground">
            Hospital Name
          </Label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="hospitalName"
              placeholder="Enter hospital name"
              value={hospitalName}
              onChange={(e) => setHospitalName(e.target.value)}
              className="pl-10 bg-background border-border focus:border-primary focus:ring-primary transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="location" className="text-sm font-medium text-foreground">
            Location / City
          </Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="location"
              placeholder="Enter city or location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="pl-10 bg-background border-border focus:border-primary focus:ring-primary transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactPerson" className="text-sm font-medium text-foreground">
            Contact Person Name
          </Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="contactPerson"
              placeholder="Enter contact person name"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              className="pl-10 bg-background border-border focus:border-primary focus:ring-primary transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactNumber" className="text-sm font-medium text-foreground">
            Contact Number
          </Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-border bg-muted text-muted-foreground text-sm">
                +91
              </span>
              <Input
                id="contactNumber"
                type="tel"
                placeholder="Enter contact number"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                className="rounded-l-none bg-background border-border focus:border-primary focus:ring-primary transition-colors"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
