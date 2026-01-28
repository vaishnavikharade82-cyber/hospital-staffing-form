"use client"

import { useState } from "react"
import { Header } from "@/components/staffing/header"
import { HospitalDetails } from "@/components/staffing/hospital-details"
import { StaffingDetails } from "@/components/staffing/staffing-details"
import { InfoBanner } from "@/components/staffing/info-banner"
import { SubmitButton } from "@/components/staffing/submit-button"
import { Card } from "@/components/ui/card"

export default function StaffingRequestPage() {
  // Hospital Details State
  const [hospitalName, setHospitalName] = useState("")
  const [location, setLocation] = useState("")
  const [contactPerson, setContactPerson] = useState("")
  const [contactNumber, setContactNumber] = useState("")

  // Staffing Details State
  const [department, setDepartment] = useState("")
  const [staffType, setStaffType] = useState("")
  const [shiftType, setShiftType] = useState("")
  const [staffCount, setStaffCount] = useState("")
  const [requiredDate, setRequiredDate] = useState("")

  // Form State
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async () => {
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Log form data (replace with actual API call)
    console.log({
      hospitalName,
      location,
      contactPerson,
      contactNumber,
      department,
      staffType,
      shiftType,
      staffCount,
      requiredDate,
    })

    setIsLoading(false)
    alert("Staffing request submitted successfully!")
  }

  return (
    <main className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Card className="overflow-hidden shadow-xl border-0">
          <Header />
          
          <div className="p-6 md:p-8 space-y-8">
            {/* Form Grid - Two columns on desktop */}
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <HospitalDetails
                hospitalName={hospitalName}
                setHospitalName={setHospitalName}
                location={location}
                setLocation={setLocation}
                contactPerson={contactPerson}
                setContactPerson={setContactPerson}
                contactNumber={contactNumber}
                setContactNumber={setContactNumber}
              />
              
              <StaffingDetails
                department={department}
                setDepartment={setDepartment}
                staffType={staffType}
                setStaffType={setStaffType}
                shiftType={shiftType}
                setShiftType={setShiftType}
                staffCount={staffCount}
                setStaffCount={setStaffCount}
                requiredDate={requiredDate}
                setRequiredDate={setRequiredDate}
              />
            </div>

            {/* Info Banner */}
            <InfoBanner />

            {/* Submit Button */}
            <SubmitButton isLoading={isLoading} onClick={handleSubmit} />
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-muted-foreground text-sm mt-6">
          Need help? Contact our support team at{" "}
          <a href="mailto:support@hospitalstaffing.com" className="text-primary hover:underline">
            support@hospitalstaffing.com
          </a>
        </p>
      </div>
    </main>
  )
}
