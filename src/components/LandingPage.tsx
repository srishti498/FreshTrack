import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Scan, Bell, TrendingUp, Users, Camera, Brain, ShoppingCart } from "lucide-react";
import { DashboardPreview } from "./DashboardPreview";
import heroImage from "@/assets/hero-image.jpg";

export const LandingPage = () => {
  const [showDashboard, setShowDashboard] = useState(false);

  if (showDashboard) {
    return <DashboardPreview onBack={() => setShowDashboard(false)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
                  🌱 Reduce Food Waste by 40%
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                  Never Let Food
                  <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                    Go to Waste
                  </span>
                </h1>
                <p className="text-xl text-white/90 leading-relaxed">
                  Smart barcode scanning, OCR expiry detection, and AI-powered notifications 
                  to keep your kitchen fresh and sustainable.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => setShowDashboard(true)}
                >
                  <Scan className="mr-2 h-5 w-5" />
                  Try Demo
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="px-8 py-4 text-lg font-semibold bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm"
                >
                  <Users className="mr-2 h-5 w-5" />
                  Join Waitlist
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">40%</div>
                  <div className="text-white/80 text-sm">Less Food Waste</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">$500+</div>
                  <div className="text-white/80 text-sm">Saved Per Year</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">50k+</div>
                  <div className="text-white/80 text-sm">Happy Users</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="Fresh fruits and vegetables with scanning technology" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
              </div>
              
              {/* Floating cards */}
              <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">3 items scanned</span>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-warning" />
                  <span className="text-sm font-medium">2 expiring soon</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to prevent food waste and save money
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-card hover:shadow-primary transition-all duration-500 group">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Camera className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl">Smart Scanning</CardTitle>
                <CardDescription>
                  Instant barcode scanning and OCR expiry date detection from product labels
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-warning transition-all duration-500 group">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-warning rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Bell className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl">Smart Notifications</CardTitle>
                <CardDescription>
                  Get timely alerts before your food expires via push, email, or SMS
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-success transition-all duration-500 group">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-success rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl">AI Recommendations</CardTitle>
                <CardDescription>
                  Recipe suggestions for expiring items and smart shopping lists
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-primary transition-all duration-500 group">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl">Waste Analytics</CardTitle>
                <CardDescription>
                  Track your progress and see how much food and money you're saving
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-warning transition-all duration-500 group">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-warning rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl">Family Sharing</CardTitle>
                <CardDescription>
                  Share your pantry with family members and sync across all devices
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-card hover:shadow-success transition-all duration-500 group">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-success rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <ShoppingCart className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl">Auto Shopping Lists</CardTitle>
                <CardDescription>
                  Automatically add expired items to your shopping list for easy restocking
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Reduce Food Waste?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of families already saving money and helping the environment
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl"
              onClick={() => setShowDashboard(true)}
            >
              <Scan className="mr-2 h-5 w-5" />
              Start Free Trial
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="px-8 py-4 text-lg font-semibold bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};