"use client"

import { useState } from "react"
import { Gift, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { OrderDialog } from "@/components/order-dialog"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* 👇 2. Sửa đoạn này: Thay <div> bằng <Link> */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-400 flex items-center justify-center">
            <Gift className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-semibold text-foreground">Zenith Gifts</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
            Về chúng tôi
          </a>
          <a href="#gifts" className="text-muted-foreground hover:text-foreground transition-colors">
            Bộ sưu tập
          </a>
          <a href="#process" className="text-muted-foreground hover:text-foreground transition-colors">
            Quy trình
          </a>
          <a href="#feedback" className="text-muted-foreground hover:text-foreground transition-colors">
            Đánh giá
          </a>
        </nav>

        {/* 👇 2. Bọc nút Desktop */}
        <div className="hidden md:block">
          <OrderDialog>
            <Button className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 text-white border-0 rounded-xl px-6">
              Đặt quà ngay
            </Button>
          </OrderDialog>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-t border-border/50 px-6 py-4">
          <nav className="flex flex-col gap-4">
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              Về chúng tôi
            </a>
            <a href="#gifts" className="text-muted-foreground hover:text-foreground transition-colors">
              Bộ sưu tập
            </a>
            <a href="#process" className="text-muted-foreground hover:text-foreground transition-colors">
              Quy trình
            </a>
            <a href="#feedback" className="text-muted-foreground hover:text-foreground transition-colors">
              Đánh giá
            </a>
            
            {/* 👇 3. Bọc nút Mobile (để khách dùng điện thoại bấm cũng được) */}
            <OrderDialog>
              <Button className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white border-0 rounded-xl w-full">
                Đặt quà ngay
              </Button>
            </OrderDialog>
          </nav>
        </div>
      )}
    </header>
  )
}