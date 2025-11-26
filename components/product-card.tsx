import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Product } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  // Tính % giảm giá
  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Card className={cn("group overflow-hidden rounded-2xl border-border/50 hover:border-purple-200 transition-all duration-300 hover:shadow-lg", className)}>
      <div className="relative aspect-square overflow-hidden bg-muted">
        {/* Badge giảm giá */}
        {discountPercentage > 0 && (
          <Badge className="absolute top-3 left-3 z-10 bg-red-500 hover:bg-red-600">
            -{discountPercentage}%
          </Badge>
        )}
        
        <Image
          src={product.images[0] || "/placeholder.jpg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Quick Action Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
           <Button size="icon" variant="secondary" className="rounded-full bg-white text-foreground hover:text-purple-600">
             <Eye className="w-4 h-4" />
           </Button>
           <Button size="icon" className="rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white border-0">
             <ShoppingCart className="w-4 h-4" />
           </Button>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="mb-2 text-xs text-muted-foreground uppercase tracking-wider font-medium">
           {/* Chỗ này mốt map category name vào, tạm thời hardcode hoặc lấy categoryId */}
           {product.categoryId} 
        </div>
        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="font-semibold text-foreground line-clamp-1 hover:text-purple-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-purple-600">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.originalPrice)}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}