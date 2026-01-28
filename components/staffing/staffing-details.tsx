"use client"

import { Stethoscope, Users, Clock, Hash, Calendar } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface StaffingDetailsProps {
  department: string
  setDepartment: (value: string) => void
  staffType: string
  setStaffType: (value: string) => void
  shiftType: string
  setShiftType: (value: string) => void
  staffCount: string
  setStaffCount: (value: string) => void
  requiredDate: string
  setRequiredDate: (value: string) => void
}

export function StaffingDetails({
  department,
  setDepartment,
  staffType,
  setStaffType,
  shiftType,
  setShiftType,
  staffCount,
  setStaffCount,
  requiredDate,
  setRequiredDate,
}: StaffingDetailsProps) {
  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
        <Stethoscope className="h-5 w-5 text-primary" />
        Staffing Details
      </h2>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="department" className="text-sm font-medium text-foreground">
            Department
          </Label>
          <Select value={department} onValueChange={setDepartment}>
            <SelectTrigger id="department" className="bg-background border-border focus:border-primary focus:ring-primary transition-colors">
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="icu">ICU</SelectItem>
              <SelectItem value="emergency">Emergency</SelectItem>
              <SelectItem value="general-ward">General Ward</SelectItem>
              <SelectItem value="ot">OT (Operation Theatre)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="staffType" className="text-sm font-medium text-foreground">
            Staff Type
          </Label>
          <Select value={staffType} onValueChange={setStaffType}>
            <SelectTrigger id="staffType" className="bg-background border-border focus:border-primary focus:ring-primary transition-colors">
              <SelectValue placeholder="Select staff type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="nurse">Nurse</SelectItem>
              <SelectItem value="technician">Technician</SelectItem>
              <SelectItem value="assistant">Assistant</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="shiftType" className="text-sm font-medium text-foreground">
            Shift Type
          </Label>
          <Select value={shiftType} onValueChange={setShiftType}>
            <SelectTrigger id="shiftType" className="bg-background border-border focus:border-primary focus:ring-primary transition-colors">
              <SelectValue placeholder="Select shift type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Day Shift</SelectItem>
              <SelectItem value="night">Night Shift</SelectItem>
              <SelectItem value="rotational">Rotational</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="staffCount" className="text-sm font-medium text-foreground">
            Number of Staff Required
          </Label>
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="staffCount"
              type="number"
              min="1"
              placeholder="Enter number"
              value={staffCount}
              onChange={(e) => setStaffCount(e.target.value)}
              className="pl-10 bg-background border-border focus:border-primary focus:ring-primary transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="requiredDate" className="text-sm font-medium text-foreground">
            Required Date
          </Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="requiredDate"
              type="date"
              value={requiredDate}
              onChange={(e) => setRequiredDate(e.target.value)}
              className="pl-10 bg-background border-border focus:border-primary focus:ring-primary transition-colors"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
