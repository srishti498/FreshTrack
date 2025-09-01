import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Camera, 
  Scan, 
  Mic, 
  Upload, 
  X, 
  Check,
  Calendar,
  Package,
  Tag
} from "lucide-react";
import { toast } from "sonner";

interface ScannerModalProps {
  onClose: () => void;
}

export const ScannerModal = ({ onClose }: ScannerModalProps) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    expiryDate: "",
    quantity: "1"
  });

  const handleBarcodeClick = async () => {
    setIsScanning(true);
    setIsProcessing(true);
    
    // Simulate barcode scanning with mock data
    setTimeout(() => {
      const mockData = {
        barcode: "1234567890123",
        name: "Organic Greek Yogurt",
        brand: "Mountain Fresh",
        category: "Dairy",
        suggestedExpiry: "2024-09-10"
      };
      
      setScannedData(mockData);
      setFormData({
        name: mockData.name,
        brand: mockData.brand,
        category: mockData.category,
        expiryDate: mockData.suggestedExpiry,
        quantity: "1"
      });
      setIsScanning(false);
      setIsProcessing(false);
      
      toast.success("Product found! Please verify the details.");
    }, 2000);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsProcessing(true);
      
      // Simulate OCR processing
      setTimeout(() => {
        toast.success("Expiry date detected: Sep 15, 2024");
        setFormData(prev => ({
          ...prev,
          expiryDate: "2024-09-15"
        }));
        setIsProcessing(false);
      }, 1500);
    }
  };

  const handleVoiceInput = () => {
    setIsProcessing(true);
    
    // Simulate voice processing
    setTimeout(() => {
      const mockVoiceData = {
        name: "Whole Milk",
        expiryDate: "2024-09-08"
      };
      
      setFormData(prev => ({
        ...prev,
        name: mockVoiceData.name,
        expiryDate: mockVoiceData.expiryDate
      }));
      setIsProcessing(false);
      
      toast.success("Voice input processed!");
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.expiryDate) {
      toast.error("Please fill in required fields");
      return;
    }

    // Simulate adding item
    setTimeout(() => {
      toast.success("Item added successfully!");
      onClose();
    }, 500);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Scan className="h-5 w-5 text-primary" />
            Add Food Item
          </DialogTitle>
          <DialogDescription>
            Scan a barcode, upload an image, or use voice input to quickly add items
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="scan" className="w-full">
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="scan" className="flex items-center gap-2">
              <Scan className="h-4 w-4" />
              Scan
            </TabsTrigger>
            <TabsTrigger value="camera" className="flex items-center gap-2">
              <Camera className="h-4 w-4" />
              Camera
            </TabsTrigger>
            <TabsTrigger value="voice" className="flex items-center gap-2">
              <Mic className="h-4 w-4" />
              Voice
            </TabsTrigger>
            <TabsTrigger value="manual" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Manual
            </TabsTrigger>
          </TabsList>

          <TabsContent value="scan" className="space-y-4">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2">
                  <Scan className="h-5 w-5" />
                  Barcode Scanner
                </CardTitle>
                <CardDescription>
                  Click to scan a product barcode for instant product details
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                {!isScanning ? (
                  <Button 
                    size="lg" 
                    className="bg-gradient-primary text-white shadow-primary"
                    onClick={handleBarcodeClick}
                  >
                    <Scan className="h-5 w-5 mr-2" />
                    Start Barcode Scan
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto animate-pulse">
                      <Scan className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {isProcessing ? "Processing barcode..." : "Point camera at barcode"}
                    </p>
                  </div>
                )}

                {scannedData && (
                  <Card className="border-success/20 bg-success/5">
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Check className="h-4 w-4 text-success" />
                        <span className="font-medium text-success">Product Found!</span>
                      </div>
                      <div className="text-left space-y-1 text-sm">
                        <p><strong>Name:</strong> {scannedData.name}</p>
                        <p><strong>Brand:</strong> {scannedData.brand}</p>
                        <p><strong>Category:</strong> {scannedData.category}</p>
                        <Badge variant="outline" className="mt-2">
                          Barcode: {scannedData.barcode}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="camera" className="space-y-4">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2">
                  <Camera className="h-5 w-5" />
                  OCR Expiry Detection
                </CardTitle>
                <CardDescription>
                  Upload an image to automatically detect expiry dates
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageUpload}
                  ref={fileInputRef}
                  className="hidden"
                />
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isProcessing}
                >
                  <Upload className="h-5 w-5 mr-2" />
                  {isProcessing ? "Processing..." : "Upload Image"}
                </Button>
                
                {isProcessing && (
                  <div className="space-y-2">
                    <div className="w-16 h-16 bg-gradient-warning rounded-full flex items-center justify-center mx-auto animate-pulse">
                      <Camera className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-sm text-muted-foreground">Detecting expiry date...</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="voice" className="space-y-4">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2">
                  <Mic className="h-5 w-5" />
                  Voice Input
                </CardTitle>
                <CardDescription>
                  Say something like "Add milk, expires on September 5th"
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-success text-white shadow-success"
                  onClick={handleVoiceInput}
                  disabled={isProcessing}
                >
                  <Mic className="h-5 w-5 mr-2" />
                  {isProcessing ? "Listening..." : "Start Voice Input"}
                </Button>
                
                {isProcessing && (
                  <div className="space-y-2">
                    <div className="w-16 h-16 bg-gradient-success rounded-full flex items-center justify-center mx-auto animate-pulse">
                      <Mic className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-sm text-muted-foreground">Processing voice input...</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="manual" className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Organic Milk"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="brand">Brand</Label>
                  <Input
                    id="brand"
                    value={formData.brand}
                    onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                    placeholder="e.g. Fresh Valley"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    placeholder="e.g. Dairy"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    value={formData.quantity}
                    onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
                    placeholder="1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date *</Label>
                <Input
                  id="expiryDate"
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, expiryDate: e.target.value }))}
                  required
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-gradient-primary text-white">
                  <Check className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};