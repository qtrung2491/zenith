// app/products/[slug]/page.tsx
import Image from "next/image"
import { notFound } from "next/navigation"
import { products } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Heart, Truck, ShieldCheck, RefreshCw } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { OrderDialog } from "@/components/order-dialog"

// 👇 1. Sửa lại kiểu dữ liệu của params thành Promise
interface ProductDetailPageProps {
  params: Promise<{
    slug: string
  }>
}

// 👇 2. Thêm từ khóa 'async' vào trước function
export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  // 👇 3. Phải 'await' params trước khi lấy slug
  const { slug } = await params
  
  // Tìm sản phẩm dựa trên slug đã lấy được
  const product = products.find((p) => p.slug === slug)

  if (!product) {
    return notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-24 bg-background">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            
            {/* CỘT TRÁI: ẢNH SẢN PHẨM */}
            <div className="space-y-4 animate-fade-up">
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-muted border border-border/50 shadow-sm">
                <Image
                  src={product.images[0] || "/placeholder.jpg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden border cursor-pointer hover:border-purple-500 transition-all">
                    <Image src={img} alt="" fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* CỘT PHẢI: THÔNG TIN */}
            <div className="space-y-8 animate-fade-up animation-delay-200">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                    Yêu thích
                  </Badge>
                  {product.inStock ? (
                    <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                      Còn hàng
                    </Badge>
                  ) : (
                    <Badge variant="destructive">Hết hàng</Badge>
                  )}
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {product.name}
                </h1>
                
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-3xl font-bold text-purple-600">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.originalPrice)}
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              <Separator />

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <OrderDialog>
                    <Button size="lg" className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white h-14 text-lg rounded-xl shadow-lg shadow-purple-200">
                      <ShoppingCart className="mr-2 w-5 h-5" />
                      Đặt mua ngay
                    </Button>
                  </OrderDialog>
                </div>
                <Button size="lg" variant="outline" className="h-14 w-14 rounded-xl border-border">
                  <Heart className="w-6 h-6 text-muted-foreground" />
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-2xl">
                  <Truck className="w-6 h-6 text-purple-500 mb-2" />
                  <span className="text-sm font-medium">Freeship nội thành</span>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-2xl">
                  <ShieldCheck className="w-6 h-6 text-purple-500 mb-2" />
                  <span className="text-sm font-medium">Chính hãng 100%</span>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-2xl">
                  <RefreshCw className="w-6 h-6 text-purple-500 mb-2" />
                  <span className="text-sm font-medium">Đổi trả 7 ngày</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}