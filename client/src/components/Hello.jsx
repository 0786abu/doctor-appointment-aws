
import { useState } from "react"
import { Clock, Trash2 } from "lucide-react"


// Time and day options
const timeOptions = [
  "12:00 AM",
  "1:00 AM",
  "2:00 AM",
  "3:00 AM",
  "4:00 AM",
  "5:00 AM",
  "6:00 AM",
  "7:00 AM",
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
  "9:00 PM",
  "10:00 PM",
  "11:00 PM",
]


const dayOptions = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export default function WorkingHoursForm() {
  const [formData, setFormData] = useState({
    day: "",
    workingHours: ["9:00 AM"],
    open: true,
  })

  const [entries, setEntries] = useState([])
  const [selectedTime, setSelectedTime] = useState("9:00 AM")

  const handleDayChange = (e) => {
    setFormData({ ...formData, day: e.target.value })
  }

  const handleOpenChange = (e) => {
    setFormData({ ...formData, open: e.target.checked })
  }

  const handleAddHour = () => {
    if (selectedTime && !formData.workingHours.includes(selectedTime)) {
      setFormData({
        ...formData,
        workingHours: [...formData.workingHours, selectedTime],
      })
    }
  }

  const handleRemoveHour = (index) => {
    const updatedHours = [...formData.workingHours]
    updatedHours.splice(index, 1)
    setFormData({ ...formData, workingHours: updatedHours })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.day) return

    // Check if we're updating an existing entry
    const existingEntryIndex = entries.findIndex((entry) => entry.day === formData.day)

    if (existingEntryIndex >= 0) {
      // Update existing entry
      const updatedEntries = [...entries]
      updatedEntries[existingEntryIndex] = {
        ...updatedEntries[existingEntryIndex],
        workingHours: formData.workingHours,
        open: formData.open,
      }
      setEntries(updatedEntries)
    } else {
      // Add new entry
      setEntries([
        ...entries,
        {
          id: Date.now().toString(),
          day: formData.day,
          workingHours: formData.workingHours,
          open: formData.open,
        },
      ])
      console.log(entries)
    }
    
    // Reset form
    setFormData({
      day: "",
      workingHours: ["9:00 AM"],
      open: true,
    })
  }



  const handleEditEntry = (entry) => {
    setFormData({
      day: entry.day,
      workingHours: entry.workingHours,
      open: entry.open,
    })
  }

  const handleDeleteEntry = (id) => {
    setEntries(entries.filter((entry) => entry.id !== id))
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold">Working Hours</h2>
        </div>
        <div className="p-4">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="day" className="block text-sm font-medium">
                  Day
                </label>
                <select
                  id="day"
                  value={formData.day}
                  onChange={handleDayChange}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  <option value="">Select day</option>
                  {dayOptions.map((day) => (
                    <option key={day} value={day.toLowerCase()}>
                      {day}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-2 pt-8">
                <input
                  type="checkbox"
                  id="open"
                  checked={formData.open}
                  onChange={handleOpenChange}
                  className="h-4 w-4"
                />
                <label htmlFor="open" className="text-sm font-medium">
                  Open
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium">Working Hours</label>

              {formData.workingHours.map((hour, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="flex-1 flex items-center border rounded-md px-3 py-2 bg-gray-50">
                    <Clock className="h-4 w-4 mr-2 text-gray-500" />
                    <span>{hour}</span>
                  </div>
                  <button
                    type="button"
                    className="p-2 text-gray-500 hover:text-red-500"
                    onClick={() => handleRemoveHour(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div>
                  <label htmlFor="selectedTime" className="block text-sm font-medium mb-1">
                    Time
                  </label>
                  <select
                    id="selectedTime"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    {timeOptions.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={handleAddHour}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Add Hour
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              {formData.day && entries.some((e) => e.day === formData.day) ? "Update" : "Add"} Working Hours
            </button>
          </form>
        </div>
      </div>

      <div>
       <button> Submit to backend</button>
      </div>

      {entries.length > 0 && (
        <div className="mt-8 space-y-4">
          <h2 className="text-xl font-bold">Saved Working Hours</h2>
          {entries.map((entry) => (
            <div key={entry.id} className="bg-white border rounded-lg shadow-sm overflow-hidden">
              <div className="flex justify-between items-center p-4 border-b">
                <div>
                  <h3 className="font-medium capitalize">{entry.day}</h3>
                  <p className="text-sm text-gray-500">{entry.open ? "Open" : "Closed"}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    className="px-3 py-1 border rounded-md text-sm hover:bg-gray-50"
                    onClick={() => handleEditEntry(entry)}
                  >
                    Edit
                  </button>
                  <button
                    className="px-3 py-1 bg-red-50 border border-red-200 text-red-600 rounded-md text-sm hover:bg-red-100"
                    onClick={() => handleDeleteEntry(entry.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="p-4 bg-gray-50">
                <h4 className="text-sm font-medium mb-2">Hours:</h4>
                <ul className="space-y-1">
                  {entry.workingHours.map((hour, idx) => (
                    <li key={idx} className="text-sm flex items-center">
                      <Clock className="h-3 w-3 mr-2 text-gray-500" />
                      {hour}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
