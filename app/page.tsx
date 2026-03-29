"use client"

import { useState } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { Sidebar } from "@/components/dashboard/sidebar"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { Calculator } from "@/components/dashboard/calculator"
import { TodoList } from "@/components/dashboard/todo-list"
import { Calendar } from "@/components/dashboard/calendar"
import { FunZone } from "@/components/dashboard/fun-zone"

type Tab = "dashboard" | "calculator" | "todo" | "calendar" | "funzone"

function DashboardContent() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard")

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />
      case "calculator":
        return <Calculator />
      case "todo":
        return <TodoList />
      case "calendar":
        return <Calendar />
      case "funzone":
        return <FunZone />
      default:
        return <DashboardOverview />
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 lg:ml-0 pt-16 lg:pt-0">
        <div className="p-4 md:p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  )
}

export default function Home() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <DashboardContent />
    </ThemeProvider>
  )
}
