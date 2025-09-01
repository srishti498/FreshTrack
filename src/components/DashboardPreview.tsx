import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, 
  Scan, 
  Plus, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp,
  Calendar,
  Package
} from "lucide-react";
import { FoodItemCard } from "./FoodItemCard";
import { ScannerModal } from "./ScannerModal";

interface DashboardPreviewProps {
  onBack: () => void;
}

export const DashboardPreview = ({ onBack }: DashboardPreviewProps) => {
  const [showScanner, setShowScanner] = useState(false);

  // Sample data for demo
  const foodItems = [
    {
      id: "1",
      name: "Organic Milk",
      brand: "Fresh Valley",
      category: "Dairy",
      expiryDate: "2024-09-03",
      daysLeft: 2,
      status: "warning" as const,
      image: "🥛"
    },
    {
      id: "2", 
      name: "Whole Wheat Bread",
      brand: "Baker's Best",
      category: "Bakery",
      expiryDate: "2024-09-05",
      daysLeft: 4,
      status: "fresh" as const,
      image: "🍞"
    },
    {
      id: "3",
      name: "Greek Yogurt",
      brand: "Mountain Fresh",
      category: "Dairy",
      expiryDate: "2024-08-31",
      daysLeft: -1,
      status: "expired" as const,
      image: "🥛"
    },
    {
      id: "4",
      name: "Bananas",
      brand: "Fresh Market",
      category: "Fruits",
      expiryDate: "2024-09-07",
      daysLeft: 6,
      status: "fresh" as const,
      image: "🍌"
    }
  ];

  const stats = {
    totalItems: foodItems.length,
    expiringSoon: foodItems.filter(item => item.status === "warning").length,
    expired: foodItems.filter(item => item.status === "expired").length,
    fresh: foodItems.filter(item => item.status === "fresh").length,
    wasteReduction: 73,
    moneySaved: 284
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Landing
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-primary">FreshTrack</h1>
              <p className="text-sm text-muted-foreground">Dashboard Demo</p>
            </div>
          </div>
          
          <Button 
            className="bg-gradient-primary text-white shadow-primary hover:shadow-lg transition-all duration-300"
            onClick={() => setShowScanner(true)}
          >
            <Scan className="h-4 w-4 mr-2" />
            Scan Item
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Items</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalItems}</div>
              <p className="text-xs text-muted-foreground">In your pantry</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
              <Clock className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">{stats.expiringSoon}</div>
              <p className="text-xs text-muted-foreground">Next 3 days</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Waste Reduction</CardTitle>
              <TrendingUp className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{stats.wasteReduction}%</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Money Saved</CardTitle>
              <TrendingUp className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">${stats.moneySaved}</div>
              <p className="text-xs text-muted-foreground">This year</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Food Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Your Food Items</h2>
              <Button variant="outline" size="sm" onClick={() => setShowScanner(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </div>

            <div className="space-y-4">
              {foodItems.map((item) => (
                <FoodItemCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="border-0 shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setShowScanner(true)}
                >
                  <Scan className="h-4 w-4 mr-2" />
                  Scan Barcode
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Set Reminders
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>

            {/* Expiry Alert */}
            <Card className="border-warning/20 bg-warning/5 shadow-warning">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <AlertTriangle className="h-5 w-5 text-warning mr-2" />
                  Expiry Alert
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  You have {stats.expiringSoon} item(s) expiring soon and {stats.expired} expired item(s).
                </p>
                <Button size="sm" variant="outline" className="w-full">
                  View Recipe Suggestions
                </Button>
              </CardContent>
            </Card>

            {/* Progress */}
            <Card className="border-0 shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Monthly Progress</CardTitle>
                <CardDescription>
                  Food waste reduction goal
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Waste Reduction</span>
                    <span className="font-medium">{stats.wasteReduction}%</span>
                  </div>
                  <Progress value={stats.wasteReduction} className="h-2" />
                </div>
                <div className="flex items-center text-sm text-success">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Great progress this month!
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {showScanner && (
        <ScannerModal onClose={() => setShowScanner(false)} />
      )}
    </div>
  );
};