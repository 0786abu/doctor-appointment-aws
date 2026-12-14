import { useState } from "react"
import { X, Calendar, Clock, Check } from "lucide-react"

// Generate some fake available time slots
const generateTimeSlots = () => {
  const slots = []
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
  const times = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"]

  // Get current date
  const today = new Date()

  // Generate slots for the next 5 days
  for (let i = 0; i < 5; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)

    const formattedDate = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`

    // Randomly select 3-5 available times for each day
    const availableTimes = [...times].sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 3) + 3)

    slots.push({
      date: formattedDate,
      day: days[i % 5],
      times: availableTimes,
    })
  }

  return slots
}



export default function AppointmentModal({ category, isOpen, onClose }) {
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  })
  const [isBooked, setIsBooked] = useState(false)

  const availableSlots = generateTimeSlots()

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    setSelectedTime(null)
  }

  const handleTimeSelect = (time) => {
    setSelectedTime(time)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleContinue = () => {
    if (step === 1 && selectedDate && selectedTime) {
      setStep(2)
    } else if (step === 2) {
      // Submit booking
      setIsBooked(true)
      setTimeout(() => {
        onClose()
      }, 3000)
    }
  }

  const handleBack = () => {
    if (step === 2) {
      setStep(1)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Book Appointment: {category.title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        {isBooked ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Appointment Booked!</h3>
            <p className="text-gray-600 mb-4">
              Your appointment has been successfully scheduled for {selectedDate} at {selectedTime}.
            </p>
            <p className="text-gray-600">A confirmation email has been sent to {formData.email}.</p>
          </div>
        ) : (
          <>
            <div className="p-6">
              {step === 1 ? (
                <div>
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-2 flex items-center">
                      <Calendar className="w-5 h-5 mr-2 text-blue-500" />
                      Select Date & Time
                    </h3>
                    <p className="text-gray-600 mb-4">Choose from available appointment slots</p>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                      {availableSlots.map((slot, index) => (
                        <button
                          key={index}
                          className={`p-3 rounded-lg border text-center transition-colors ${
                            selectedDate === slot.date
                              ? "bg-blue-500 text-white border-blue-500"
                              : "border-gray-200 hover:border-blue-300"
                          }`}
                          onClick={() => handleDateSelect(slot.date)}
                        >
                          <div className="font-semibold">{slot.day}</div>
                          <div className="text-sm">{slot.date}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {selectedDate && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-2 flex items-center">
                        <Clock className="w-5 h-5 mr-2 text-blue-500" />
                        Available Times
                      </h3>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {availableSlots
                          .find((slot) => slot.date === selectedDate)
                          ?.times.map((time, index) => (
                            <button
                              key={index}
                              className={`p-2 rounded-lg border text-center transition-colors ${
                                selectedTime === time
                                  ? "bg-blue-500 text-white border-blue-500"
                                  : "border-gray-200 hover:border-blue-300"
                              }`}
                              onClick={() => handleTimeSelect(time)}
                            >
                              {time}
                            </button>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Your Information</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-blue-800 mb-2">Appointment Summary</h4>
                    <p className="text-blue-700">
                      <span className="font-medium">Specialist:</span> {category.title}
                    </p>
                    <p className="text-blue-700">
                      <span className="font-medium">Date:</span> {selectedDate}
                    </p>
                    <p className="text-blue-700">
                      <span className="font-medium">Time:</span> {selectedTime}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-between">
              {step === 1 ? (
                <button
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
              ) : (
                <button
                  onClick={handleBack}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Back
                </button>
              )}

              <button
                onClick={handleContinue}
                disabled={step === 1 && (!selectedDate || !selectedTime)}
                className={`px-6 py-2 rounded-md bg-blue-600 text-white ${
                  step === 1 && (!selectedDate || !selectedTime) ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-700"
                }`}
              >
                {step === 1 ? "Continue" : "Book Appointment"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

