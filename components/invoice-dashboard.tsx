"use client"

import { useState,useEffect } from "react"
import { ArrowLeft, Plus, ChevronDown, MoreHorizontal, Edit, TrendingUp, Clock, AlertCircle } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { IncomeChart } from "@/components/income-chart"
import { ThemeToggle } from "@/components/theme-toggle"

const invoices = [
  { id: 1, client: "Client Name", amount: "$2,000", date: "Due 2024-06-15", status: "update", color: "bg-purple-500" },
  { id: 2, client: "Client Name", amount: "$3,000", date: "Due 2024-06-15", status: "unpaid", color: "bg-gray-400" },
  { id: 3, client: "Income Trend", amount: "$2,000", date: "Due 2024-06-15", status: "overdue", color: "bg-red-500" },
  { id: 4, client: "Income Trend", amount: "$2,000", date: "Due 2024-06-15", status: "paid", color: "bg-green-500" },
  { id: 5, client: "Income Trend", amount: "$2,000", date: "Due 2024-06-15", status: "paid", color: "bg-green-500" },
  {
    id: 6,
    client: "Income Trend",
    amount: "$2,000",
    date: "Due 2024-06-15",
    status: "pending",
    color: "bg-yellow-500",
  },
  { id: 7, client: "Income Trend", amount: "$2,000", date: "Due 2024-06-15", status: "paid", color: "bg-green-500" },
  { id: 8, client: "Income Trend", amount: "$2,000", date: "Due 2024-06-15", status: "overdue", color: "bg-red-500" },
  {
    id: 9,
    client: "Income Trend",
    amount: "$2,000",
    date: "Due 2024-06-15",
    status: "pending",
    color: "bg-yellow-500",
  },
  { id: 10, client: "Income Trend", amount: "$2,000", date: "Due 2024-06-15", status: "draft", color: "bg-gray-400" },
  { id: 11, client: "Income Trend", amount: "$2,000", date: "Due 2024-06-15", status: "paid", color: "bg-green-500" },
]

const getStatusBadge = (status: string) => {
    

  switch (status) {
    case "update":
      return <Badge className="bg-info hover:bg-info/90 text-info-foreground shadow-sm">Update Status</Badge>
    case "unpaid":
      return (
        <Badge variant="secondary" className="bg-muted text-muted-foreground border border-border/50">
          Unpaid
        </Badge>
      )
    case "overdue":
      return <Badge className="bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-sm">Overdue</Badge>
    case "paid":
      return <Badge className="bg-success hover:bg-success/90 text-success-foreground shadow-sm">Paid</Badge>
    case "pending":
      return <Badge className="bg-warning hover:bg-warning/90 text-warning-foreground shadow-sm">Pending</Badge>
    case "draft":
      return (
        <Badge variant="outline" className="border-border text-muted-foreground bg-background/50">
          Draft
        </Badge>
      )
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export function InvoiceDashboard() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000); // update every second

    return () => clearInterval(timer); // cleanup
  }, []);
  const [selectedPeriod, setSelectedPeriod] = useState("3Months")

  const handleCreateInvoice = () => {
    console.log("Creating new invoice...")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Container */}
      <div className="mx-auto max-w-sm bg-blue-100 dark:bg-gray-500  min-h-screen lg:max-w-md lg:my-8 lg:rounded-3xl lg:shadow-strong lg:overflow-hidden lg:border lg:border-border/5">
        {/* Header */}
        <div className="bg-primary dark:bg-gray-900 gradient-primary px-6 py-5 flex items-center justify-between text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
          <div className="flex items-center gap-3 relative z-10">
            <ArrowLeft className="w-5 h-5 cursor-pointer hover:opacity-80 transition-all duration-200 hover:scale-110" />
            <span className="text-sm font-medium"> {time.toLocaleTimeString("en-IN", { hour: 'numeric', minute: 'numeric', hour12: true })}</span>
          </div>
          <h1 className="font-bold text-xl relative z-10 tracking-tight">Dashboard</h1>
          <div className="flex items-center gap-3 relative z-10">
            <ThemeToggle />
            <div className="flex gap-1">
              <div className="w-1 h-3 bg-white rounded-full shadow-sm"></div>
              <div className="w-1 h-3 bg-white rounded-full shadow-sm"></div>
              <div className="w-1 h-3 bg-white rounded-full shadow-sm"></div>
              <div className="w-1 h-3 bg-white/60 rounded-full"></div>
            </div>
            <Avatar className="w-9 h-9 border-2 border-white/30 shadow-medium">
              <AvatarImage src="/abstract-profile.png" />
              <AvatarFallback className="bg-white/20 text-white text-sm font-semibold">U</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8 animate-fade-in">
          {/* Create New Invoice */}
          <Card
            className="border-border/50 shadow-soft hover:shadow-medium hover-lift transition-all duration-300 cursor-pointer group gradient-card relative overflow-hidden animate-scale-in"
            onClick={handleCreateInvoice}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <CardContent className="p-8 text-center relative z-10">
              <div className="w-24 h-24 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-soft">
                <Plus className="w-12 h-12 text-primary group-hover:text-accent transition-colors duration-300" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">Create New Invoice</h2>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Start by creating and editing your invoice
              </p>
              <p className="text-xs text-muted-foreground/80">Or Upload an existing invoice and set payment reminder</p>
            </CardContent>
          </Card>

          {/* Time Period Selector */}
          <Card className="border-border/50 shadow-soft bg-card/80 backdrop-blur-sm hover-lift animate-slide-up">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">Time Period</span>
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-3 py-1 rounded-lg">
                  <span>01/01/2024 - 30/06/2024</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={selectedPeriod === "1Month" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedPeriod("1Month")}
                  className="text-xs font-medium rounded-lg"
                >
                  1 Month
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  className="text-xs font-medium bg-primary hover:bg-primary/90 rounded-lg shadow-sm"
                >
                  3 Months
                </Button>
                <Button
                  variant={selectedPeriod === "1Year" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedPeriod("1Year")}
                  className="text-xs font-medium rounded-lg"
                >
                  1 Year
                </Button>
                <ChevronDown className="w-4 h-4 text-muted-foreground ml-2 hover:text-foreground transition-colors cursor-pointer" />
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                <span className="text-base">📅</span>
                <span>Custom Range</span>
              </div>
            </CardContent>
          </Card>

          {/* Financial Stats */}
          <div className="grid gap-4 animate-slide-up">
            <Card className="border-border/50 shadow-medium gradient-card relative overflow-hidden hover-lift">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-success/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
              <CardHeader className="pb-4 relative z-10">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="p-2 bg-success/10 rounded-xl">
                    <TrendingUp className="w-6 h-6 text-success" />
                  </div>
                  <span className="font-bold">Total Earnings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 relative z-10">
                <p className="text-5xl font-black text-foreground mb-8 tracking-tight">$125,000</p>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3 p-4 bg-info/5 rounded-xl border border-info/20">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-info/10 rounded-lg">
                        <Clock className="w-4 h-4 text-info" />
                      </div>
                      <p className="text-sm font-semibold text-muted-foreground">Payment Awaited</p>
                    </div>
                    <p className="text-2xl font-bold text-info">$25,000</p>
                  </div>
                  <div className="space-y-3 p-4 bg-destructive/5 rounded-xl border border-destructive/20">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-destructive/10 rounded-lg">
                        <AlertCircle className="w-4 h-4 text-destructive" />
                      </div>
                      <p className="text-sm font-semibold text-muted-foreground">Payment Overdue</p>
                    </div>
                    <p className="text-2xl font-bold text-destructive">$25,000</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          

          {/* Income Trend Chart */}
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground dark:text-black mb-2">Income Analytics</h3>
              <p className="text-sm text-muted-foreground dark:text-gray-300 leading-relaxed">
                Comprehensive view of your financial performance over time
              </p>
            </div>
            <Card className="border-border/50 shadow-medium bg-card/80 backdrop-blur-sm hover-lift animate-fade-in">
              <CardContent className="p-6">
                <IncomeChart />
              </CardContent>
            </Card>
          </div>

          <div className="pt-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground dark:text-black">Your Invoices</h3>
                <p className="text-sm text-muted-foreground dark:text-gray-300 mt-1">Manage and track all your invoices</p>
              </div>
              <MoreHorizontal className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-foreground transition-all duration-200 hover:scale-110" />
            </div>

            <Card className="border-border/50 shadow-medium bg-card/80 backdrop-blur-sm hover-lift animate-slide-up">
              <CardContent className="p-6">
                <div className="space-y-2">
                  {invoices.map((invoice, index) => (
                    <div
                      key={invoice.id}
                      className={`flex items-center justify-between py-4 px-5 rounded-xl hover:bg-muted/50 transition-all duration-200 cursor-pointer group hover:shadow-soft hover-lift ${
                        index !== invoices.length - 1 ? "border-b border-border/20" : ""
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded-full ${invoice.color} shadow-sm group-hover:scale-110 transition-transform duration-200`}></div>
                        <div>
                          <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-200">{invoice.client}</p>
                          <p className="text-xs text-muted-foreground mt-1 font-medium">
                            {invoice.amount} • {invoice.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {getStatusBadge(invoice.status)}
                        {invoice.status === "draft" && (
                          <Edit className="w-4 h-4 text-muted-foreground hover:text-primary transition-all duration-200 hover:scale-110" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Footer */}
          <div className="text-center py-8 mt-12 border-t border-border/30">
            <div className="space-y-2">
              <p className="text-sm font-bold text-primary">Sparkonomy</p>
              <p className="text-xs text-muted-foreground">Professional Invoice Management</p>
              <p className="text-xs text-muted-foreground/60">www.sparkonomy.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
