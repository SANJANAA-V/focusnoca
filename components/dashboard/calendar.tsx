"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, X, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Note {
  id: string
  date: string
  text: string
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

export function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [notes, setNotes] = useState<Note[]>([])
  const [newNote, setNewNote] = useState("")

  // Load notes from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("focushub-calendar-notes")
    if (stored) {
      setNotes(JSON.parse(stored))
    }
  }, [])

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("focushub-calendar-notes", JSON.stringify(notes))
  }, [notes])

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()

  const today = new Date()
  const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const getDateString = (day: number) => {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
  }

  const getNotesForDate = (dateString: string) => {
    return notes.filter((note) => note.date === dateString)
  }

  const addNote = () => {
    if (!newNote.trim() || !selectedDate) return

    const note: Note = {
      id: crypto.randomUUID(),
      date: selectedDate,
      text: newNote.trim(),
    }

    setNotes([...notes, note])
    setNewNote("")
  }

  const deleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id))
  }

  const calendarDays = []

  // Previous month days
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    calendarDays.push({
      day: daysInPrevMonth - i,
      isCurrentMonth: false,
      dateString: "",
    })
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: true,
      dateString: getDateString(day),
    })
  }

  // Next month days
  const remainingDays = 42 - calendarDays.length
  for (let day = 1; day <= remainingDays; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: false,
      dateString: "",
    })
  }

  const selectedDateNotes = selectedDate ? getNotesForDate(selectedDate) : []

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-card/50 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Calendar</h2>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={prevMonth}
              className="rounded-xl"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <span className="text-lg font-semibold text-foreground min-w-40 text-center">
              {MONTHS[month]} {year}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={nextMonth}
              className="rounded-xl"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-4">
          {DAYS.map((day) => (
            <div
              key={day}
              className="text-center text-sm font-medium text-muted-foreground py-2"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((item, index) => {
            const hasNotes = item.isCurrentMonth && getNotesForDate(item.dateString).length > 0
            const isToday = item.dateString === todayString
            const isSelected = item.dateString === selectedDate

            return (
              <button
                key={index}
                onClick={() => item.isCurrentMonth && setSelectedDate(item.dateString)}
                disabled={!item.isCurrentMonth}
                className={cn(
                  "aspect-square rounded-xl text-sm font-medium transition-all duration-200 relative",
                  item.isCurrentMonth
                    ? "hover:bg-secondary cursor-pointer"
                    : "text-muted-foreground/30 cursor-default",
                  isToday && "bg-primary text-primary-foreground hover:bg-primary/90",
                  isSelected && !isToday && "bg-accent text-accent-foreground",
                  !isToday && !isSelected && item.isCurrentMonth && "text-foreground"
                )}
              >
                {item.day}
                {hasNotes && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent" />
                )}
              </button>
            )
          })}
        </div>

        {/* Notes Section */}
        {selectedDate && (
          <div className="mt-6 pt-6 border-t border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">
                Notes for {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", { 
                  weekday: "long",
                  month: "long", 
                  day: "numeric" 
                })}
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedDate(null)}
                className="rounded-lg"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex gap-2 mb-4">
              <Input
                type="text"
                placeholder="Add a note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addNote()}
                className="flex-1 bg-secondary/50 border-0 rounded-xl h-10"
              />
              <Button
                onClick={addNote}
                size="icon"
                className="h-10 w-10 rounded-xl bg-primary hover:bg-primary/90"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2 max-h-40 overflow-y-auto">
              {selectedDateNotes.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No notes for this date
                </p>
              ) : (
                selectedDateNotes.map((note) => (
                  <div
                    key={note.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 group"
                  >
                    <span className="text-sm text-foreground">{note.text}</span>
                    <button
                      onClick={() => deleteNote(note.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-destructive hover:bg-destructive/10 transition-all duration-200"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
