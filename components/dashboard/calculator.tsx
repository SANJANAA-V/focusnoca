"use client"

import { useState, useEffect, useCallback } from "react"
import { cn } from "@/lib/utils"
import { Delete } from "lucide-react"

export function Calculator() {
  const [display, setDisplay] = useState("0")
  const [previousValue, setPreviousValue] = useState<string | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit)
      setWaitingForOperand(false)
    } else {
      setDisplay(display === "0" ? digit : display + digit)
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.")
      setWaitingForOperand(false)
      return
    }

    if (!display.includes(".")) {
      setDisplay(display + ".")
    }
  }

  const clear = () => {
    setDisplay("0")
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(display)
    } else if (operation) {
      const currentValue = parseFloat(previousValue)
      let result: number

      switch (operation) {
        case "+":
          result = currentValue + inputValue
          break
        case "-":
          result = currentValue - inputValue
          break
        case "*":
          result = currentValue * inputValue
          break
        case "/":
          result = inputValue !== 0 ? currentValue / inputValue : 0
          break
        case "%":
          result = currentValue % inputValue
          break
        default:
          result = inputValue
      }

      setDisplay(String(result))
      setPreviousValue(String(result))
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = () => {
    if (!operation || previousValue === null) return

    const inputValue = parseFloat(display)
    const currentValue = parseFloat(previousValue)
    let result: number

    switch (operation) {
      case "+":
        result = currentValue + inputValue
        break
      case "-":
        result = currentValue - inputValue
        break
      case "*":
        result = currentValue * inputValue
        break
      case "/":
        result = inputValue !== 0 ? currentValue / inputValue : 0
        break
      case "%":
        result = currentValue % inputValue
        break
      default:
        result = inputValue
    }

    setDisplay(String(result))
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(true)
  }

  const backspace = useCallback(() => {
    setDisplay(display.length > 1 ? display.slice(0, -1) : "0")
  }, [display])

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default for calculator keys
      if (/^[0-9+\-*/%=.]$/.test(e.key) || e.key === "Enter" || e.key === "Backspace" || e.key === "Escape") {
        e.preventDefault()
      }

      if (/^[0-9]$/.test(e.key)) {
        inputDigit(e.key)
      } else if (e.key === ".") {
        inputDecimal()
      } else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/" || e.key === "%") {
        performOperation(e.key)
      } else if (e.key === "Enter" || e.key === "=") {
        calculate()
      } else if (e.key === "Escape" || e.key === "c" || e.key === "C") {
        clear()
      } else if (e.key === "Backspace") {
        backspace()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [display, previousValue, operation, waitingForOperand, backspace])

  const buttons = [
    { label: "C", action: clear, className: "bg-destructive/20 text-destructive hover:bg-destructive/30" },
    { label: "%", action: () => performOperation("%"), className: "bg-secondary text-secondary-foreground hover:bg-secondary/80" },
    { label: <Delete className="h-5 w-5" />, action: backspace, className: "bg-secondary text-secondary-foreground hover:bg-secondary/80" },
    { label: "/", action: () => performOperation("/"), className: "bg-primary text-primary-foreground hover:bg-primary/90" },
    { label: "7", action: () => inputDigit("7"), className: "bg-card hover:bg-secondary" },
    { label: "8", action: () => inputDigit("8"), className: "bg-card hover:bg-secondary" },
    { label: "9", action: () => inputDigit("9"), className: "bg-card hover:bg-secondary" },
    { label: "*", action: () => performOperation("*"), className: "bg-primary text-primary-foreground hover:bg-primary/90" },
    { label: "4", action: () => inputDigit("4"), className: "bg-card hover:bg-secondary" },
    { label: "5", action: () => inputDigit("5"), className: "bg-card hover:bg-secondary" },
    { label: "6", action: () => inputDigit("6"), className: "bg-card hover:bg-secondary" },
    { label: "-", action: () => performOperation("-"), className: "bg-primary text-primary-foreground hover:bg-primary/90" },
    { label: "1", action: () => inputDigit("1"), className: "bg-card hover:bg-secondary" },
    { label: "2", action: () => inputDigit("2"), className: "bg-card hover:bg-secondary" },
    { label: "3", action: () => inputDigit("3"), className: "bg-card hover:bg-secondary" },
    { label: "+", action: () => performOperation("+"), className: "bg-primary text-primary-foreground hover:bg-primary/90" },
    { label: "0", action: () => inputDigit("0"), className: "bg-card hover:bg-secondary col-span-2" },
    { label: ".", action: inputDecimal, className: "bg-card hover:bg-secondary" },
    { label: "=", action: calculate, className: "bg-accent text-accent-foreground hover:bg-accent/90" },
  ]

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="bg-card/50 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-border">
        <h2 className="text-xl font-bold text-foreground mb-4">Calculator</h2>
        
        {/* Display */}
        <div className="bg-secondary/50 rounded-2xl p-4 mb-4">
          <div className="text-right">
            {previousValue && operation && (
              <div className="text-sm text-muted-foreground mb-1">
                {previousValue} {operation}
              </div>
            )}
            <div className="text-3xl font-bold text-foreground truncate">
              {display}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((button, index) => (
            <button
              key={index}
              onClick={button.action}
              className={cn(
                "h-14 rounded-xl font-semibold text-lg transition-all duration-200 active:scale-95 flex items-center justify-center",
                button.className
              )}
            >
              {button.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
