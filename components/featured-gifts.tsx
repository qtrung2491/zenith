import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { products } from "@/lib/mock-data" // Import dữ liệu
import { ProductCard } from "@/components/product-card"
import Link from "next/link"

export function FeaturedGifts() {
  // Lọc ra các sản phẩm nổi bật (isFeatured = true) và lấy 4 cái đầu tiên
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4)

  return (
    <section id="gifts" className="py-24 bg-gradient-to-b from-background to-purple-50/50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bộ sưu tập{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              nổi bật
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">Khám phá những set quà được yêu thích nhất</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <div 
              key={product.id} 
              className="animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
  {/* Dùng thẻ Link bọc nút Button */}
  <Link href="/shop">
    <Button variant="outline" size="lg" className="rounded-2xl border-purple-200 hover:bg-purple-50 text-purple-700">
      Xem tất cả sản phẩm
      <ArrowRight className="ml-2 w-4 h-4" />
    </Button>
  </Link>
</div>
      </div>
    </section>
  )
}