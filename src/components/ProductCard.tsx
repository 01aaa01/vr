import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import {
  Card,
  CardContent
} from "@/components/ui/card"
import { ShoppingCart, Star } from "lucide-react"

interface ProductCardProps {
  id: number;
  img: string;
  name: string;
  price: number;
  aksiya: string | false;
  reting: number;
  reviews: number;
}

export const ProductCard = ({ img, name, price, aksiya, reting: _reting, reviews }: ProductCardProps) => {
  const originalPrice = aksiya ? Math.round(price / (1 - parseFloat(aksiya) / 100)) : null;
  
  const renderStars = () => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star 
          key={i} 
          className="w-4 h-4 fill-yellow-400 text-yellow-400" 
        />
      );
    }
    return stars;
  };
  
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="relative bg-gray-50 flex items-center justify-center h-64 overflow-hidden">
          <img 
            src={img} 
            alt={name} 
            className="w-full h-full object-contain" 
          />
          {aksiya && (
            <Badge 
              variant="destructive" 
              className="absolute top-2 left-2 text-white bg-red-500"
            >
              -{aksiya}
            </Badge>
          )}
        </div>
        <div className="p-4 space-y-3">
          <h3 className="text-lg font-semibold">{name}</h3>
          <div className="flex items-center gap-2 flex-wrap">
            {originalPrice && (
              <span className="text-gray-500 line-through text-sm">${originalPrice}</span>
            )}
            <Badge variant="outline" className="text-base font-semibold">
              ${price}
            </Badge>
          </div>
          {reviews > 0 && (
            <div className="flex items-center gap-1">
              {renderStars()}
              <span className="text-sm text-gray-600 ml-1">({reviews})</span>
            </div>
          )}
          <Button className="w-full cursor-pointer" variant="default">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add To Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
