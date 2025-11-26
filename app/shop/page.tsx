// app/shop/page.tsx
"use client" // Phải có dòng này để dùng State (Logic lọc)

import { useState, useMemo } from "react"
import { products, categories } from "@/lib/mock-data"
import { ProductCard } from "@/components/product-card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

const ITEMS_PER_PAGE = 9

export default function ShopPage() {
  // 1. Khai báo các biến trạng thái (State)
  const [selectedCats, setSelectedCats] = useState<string[]>([]) // Danh mục đang chọn
  const [priceRange, setPriceRange] = useState([2000000]) // Giá max (mặc định 2tr)
  const [currentPage, setCurrentPage] = useState(1)

  // 2. Logic lọc sản phẩm (Backend giả lập)
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Lọc theo danh mục
      const matchCat = selectedCats.length === 0 || selectedCats.includes(product.categoryId)
      // Lọc theo giá
      const matchPrice = product.price <= priceRange[0]
      
      return matchCat && matchPrice
    })
  }, [selectedCats, priceRange])

  // 3. Logic phân trang
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE, 
    currentPage * ITEMS_PER_PAGE
  )

  // Hàm xử lý khi bấm checkbox danh mục
  const toggleCategory = (catId: string) => {
    setSelectedCats(prev => 
      prev.includes(catId) ? prev.filter(id => id !== catId) : [...prev, catId]
    )
    setCurrentPage(1) // Reset về trang 1 khi lọc
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-24 bg-background">
        <div className="max-w-[1200px] mx-auto px-6">
          
          <div className="mb-12 text-center animate-fade-up">
            <h1 className="text-4xl font-bold mb-4">Cửa Hàng Quà Tặng</h1>
            <p className="text-muted-foreground">
              Tìm thấy <strong>{filteredProducts.length}</strong> món quà phù hợp với bạn
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-12">
            {/* --- SIDEBAR LỌC --- */}
            <aside className="w-full md:w-64 space-y-8 flex-shrink-0 h-fit sticky top-24">
              
              {/* Lọc Danh mục */}
              <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm">
                <h3 className="font-semibold mb-4 text-lg">Danh mục</h3>
                <div className="space-y-3">
                  {categories.map((cat) => (
                    <div key={cat.id} className="flex items-center space-x-2">
                      <Checkbox 
                        id={cat.id} 
                        checked={selectedCats.includes(cat.id)}
                        onCheckedChange={() => toggleCategory(cat.id)}
                      />
                      <Label htmlFor={cat.id} className="text-sm font-normal cursor-pointer">
                        {cat.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lọc Giá */}
              <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm">
                <h3 className="font-semibold mb-4 text-lg">Tầm giá tối đa</h3>
                <Slider 
                  defaultValue={[2000000]} 
                  max={3000000} 
                  step={50000} 
                  value={priceRange}
                  onValueChange={(val) => {
                    setPriceRange(val)
                    setCurrentPage(1)
                  }}
                  className="mb-4" 
                />
                <div className="flex items-center justify-between text-sm font-medium text-purple-600">
                  <span>0đ</span>
                  <span>{new Intl.NumberFormat('vi-VN').format(priceRange[0])}đ</span>
                </div>
              </div>
            </aside>

            {/* --- DANH SÁCH SẢN PHẨM --- */}
            <div className="flex-1">
              {currentProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentProducts.map((product) => (
                    <div key={product.id} className="animate-fade-up">
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  Không tìm thấy sản phẩm nào trong khoảng giá này.
                </div>
              )}

              {/* --- PHÂN TRANG --- */}
              {totalPages > 1 && (
                <div className="mt-12">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <Button 
                          variant="ghost" 
                          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                          disabled={currentPage === 1}
                        >
                          Trước
                        </Button>
                      </PaginationItem>
                      
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <PaginationItem key={i}>
                          <PaginationLink 
                            isActive={currentPage === i + 1}
                            onClick={() => setCurrentPage(i + 1)}
                            className="cursor-pointer"
                          >
                            {i + 1}
                          </PaginationLink>
                        </PaginationItem>
                      ))}

                      <PaginationItem>
                        <Button 
                          variant="ghost" 
                          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                          disabled={currentPage === totalPages}
                        >
                          Sau
                        </Button>
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}