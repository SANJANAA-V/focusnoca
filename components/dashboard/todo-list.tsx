"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Plus, Trash2, Check, Circle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

type Filter = "all" | "completed" | "pending"

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState("")
  const [filter, setFilter] = useState<Filter>("all")

  // Load todos from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("focushub-todos")
    if (stored) {
      setTodos(JSON.parse(stored))
    }
  }, [])

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem("focushub-todos", JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    if (!newTodo.trim()) return

    const todo: Todo = {
      id: crypto.randomUUID(),
      text: newTodo.trim(),
      completed: false,
      createdAt: Date.now(),
    }

    setTodos([todo, ...todos])
    setNewTodo("")
  }

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed
    if (filter === "pending") return !todo.completed
    return true
  })

  const completedCount = todos.filter((t) => t.completed).length
  const pendingCount = todos.filter((t) => !t.completed).length

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-card/50 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">To-Do List</h2>
          <div className="flex items-center gap-2 text-sm">
            <span className="px-2 py-1 rounded-lg bg-accent/20 text-accent-foreground">
              {completedCount} done
            </span>
            <span className="px-2 py-1 rounded-lg bg-primary/20 text-primary">
              {pendingCount} pending
            </span>
          </div>
        </div>

        {/* Add Todo */}
        <div className="flex gap-3 mb-6">
          <Input
            type="text"
            placeholder="Add a new task..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            className="flex-1 bg-secondary/50 border-0 rounded-xl h-12 px-4"
          />
          <Button
            onClick={addTodo}
            className="h-12 px-6 rounded-xl bg-primary hover:bg-primary/90"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-4">
          {(["all", "pending", "completed"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>No tasks yet. Add one above!</p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className={cn(
                  "flex items-center gap-3 p-4 rounded-xl transition-all duration-200 group",
                  todo.completed
                    ? "bg-accent/10"
                    : "bg-secondary/30 hover:bg-secondary/50"
                )}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200",
                    todo.completed
                      ? "bg-accent border-accent text-accent-foreground"
                      : "border-muted-foreground hover:border-primary"
                  )}
                >
                  {todo.completed && <Check className="h-4 w-4" />}
                </button>
                <span
                  className={cn(
                    "flex-1 text-foreground transition-all duration-200",
                    todo.completed && "line-through text-muted-foreground"
                  )}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 rounded-lg text-destructive hover:bg-destructive/10 transition-all duration-200"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
