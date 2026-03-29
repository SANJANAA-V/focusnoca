"use client"

import { useEffect, useState } from "react"
import { Calculator, Calendar, CheckSquare, Gamepad2, Clock, TrendingUp } from "lucide-react"

interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

interface Note {
  id: string
  date: string
  text: string
}

export function DashboardOverview() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [currentTime, setCurrentTime] = useState<Date | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setCurrentTime(new Date())
    
    const storedTodos = localStorage.getItem("focushub-todos")
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos))
    }

    const storedNotes = localStorage.getItem("focushub-calendar-notes")
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes))
    }

    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const completedTodos = todos.filter((t) => t.completed).length
  const pendingTodos = todos.filter((t) => !t.completed).length
  const todayNotes = notes.filter((n) => {
    const today = new Date()
    const noteDate = new Date(n.date)
    return (
      noteDate.getFullYear() === today.getFullYear() &&
      noteDate.getMonth() === today.getMonth() &&
      noteDate.getDate() === today.getDate()
    )
  })

  const greeting = () => {
    if (!currentTime) return "Welcome"
    const hour = currentTime.getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
  }

  const stats = [
    {
      label: "Tasks Completed",
      value: completedTodos,
      icon: CheckSquare,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      label: "Tasks Pending",
      value: pendingTodos,
      icon: TrendingUp,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Today's Notes",
      value: todayNotes.length,
      icon: Calendar,
      color: "text-chart-3",
      bg: "bg-chart-3/10",
    },
    {
      label: "Total Notes",
      value: notes.length,
      icon: Clock,
      color: "text-chart-4",
      bg: "bg-chart-4/10",
    },
  ]

  const quickActions = [
    {
      label: "Calculator",
      description: "Quick calculations",
      icon: Calculator,
      gradient: "from-primary to-primary/60",
    },
    {
      label: "To-Do List",
      description: "Manage your tasks",
      icon: CheckSquare,
      gradient: "from-accent to-accent/60",
    },
    {
      label: "Calendar",
      description: "View your schedule",
      icon: Calendar,
      gradient: "from-chart-3 to-chart-3/60",
    },
    {
      label: "Fun Zone",
      description: "Take a break",
      icon: Gamepad2,
      gradient: "from-chart-4 to-chart-4/60",
    },
  ]

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-br from-primary/20 via-accent/10 to-transparent rounded-3xl p-8 border border-border">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {greeting()}!
            </h1>
            <p className="text-muted-foreground">
              {"Welcome back to FocusHub. Here's your productivity overview."}
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-foreground tabular-nums">
              {mounted && currentTime ? currentTime.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              }) : "--:--"}
            </div>
            <div className="text-sm text-muted-foreground">
              {mounted && currentTime ? currentTime.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              }) : "Loading..."}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card/50 backdrop-blur-xl rounded-2xl p-5 border border-border"
          >
            <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <div
              key={action.label}
              className="group bg-card/50 backdrop-blur-xl rounded-2xl p-5 border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <action.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="font-semibold text-foreground">{action.label}</div>
              <div className="text-sm text-muted-foreground">{action.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Tasks */}
      {todos.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-foreground mb-4">Recent Tasks</h2>
          <div className="bg-card/50 backdrop-blur-xl rounded-2xl p-5 border border-border">
            <div className="space-y-3">
              {todos.slice(0, 5).map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30"
                >
                  <div
                    className={`w-3 h-3 rounded-full ${
                      todo.completed ? "bg-accent" : "bg-primary"
                    }`}
                  />
                  <span
                    className={`flex-1 ${
                      todo.completed
                        ? "line-through text-muted-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {todo.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
