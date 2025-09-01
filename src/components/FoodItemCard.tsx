import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  MoreHorizontal,
  Edit,
  Trash2
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface FoodItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  expiryDate: string;
  daysLeft: number;
  status: "fresh" | "warning" | "expired";
  image: string;
}

interface FoodItemCardProps {
  item: FoodItem;
}

export const FoodItemCard = ({ item }: FoodItemCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "fresh": return "text-success";
      case "warning": return "text-warning";
      case "expired": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "fresh": return <CheckCircle className="h-4 w-4" />;
      case "warning": return <AlertTriangle className="h-4 w-4" />;
      case "expired": return <XCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const getStatusBadge = (status: string, daysLeft: number) => {
    switch (status) {
      case "fresh":
        return (
          <Badge variant="outline" className="border-success text-success bg-success/10">
            {daysLeft} days left
          </Badge>
        );
      case "warning":
        return (
          <Badge variant="outline" className="border-warning text-warning bg-warning/10">
            {daysLeft} days left
          </Badge>
        );
      case "expired":
        return (
          <Badge variant="outline" className="border-destructive text-destructive bg-destructive/10">
            Expired {Math.abs(daysLeft)} days ago
          </Badge>
        );
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <Card className="border-0 shadow-card hover:shadow-lg transition-all duration-300 group">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            {/* Item Image/Icon */}
            <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-2xl">
              {item.image}
            </div>

            {/* Item Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg truncate">{item.name}</h3>
                <div className={`flex items-center gap-1 ${getStatusColor(item.status)}`}>
                  {getStatusIcon(item.status)}
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                <span>{item.brand}</span>
                <span>•</span>
                <span>{item.category}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>Expires {formatDate(item.expiryDate)}</span>
                </div>
                {getStatusBadge(item.status, item.daysLeft)}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Item
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Item
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};