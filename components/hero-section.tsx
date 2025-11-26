import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
// 👇 1. Import OrderDialog
import { OrderDialog } from "@/components/order-dialog"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-pink-300/30 via-purple-300/30 to-indigo-300/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-purple-200/40 to-pink-200/40 rounded-full blur-3xl" />

      <div className="relative max-w-[1200px] mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-purple-200/50">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span className="text-sm font-medium text-purple-700">Quà tặng cao cấp</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground text-balance">
              Zenith Gifts –
              <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                {" "}
               Chọn quà không khó,có Zenith lo
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
              Mỗi món quà là một thông điệp yêu thương. Hãy để Zenith Gifts giúp bạn gửi gắm cảm xúc đến người thương
              yêu.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* 👇 2. Bọc nút Đặt quà ngay */}
              <OrderDialog>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 text-white border-0 rounded-2xl px-8 py-6 text-lg font-semibold shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 hover:scale-[1.03]"
                >
                  Đặt quà ngay
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </OrderDialog>

              {/* Nút này dẫn xuống section bộ sưu tập nên không cần bọc */}
              <a href="#gifts"> 
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-2xl px-8 py-6 text-lg font-semibold border-purple-200 hover:bg-purple-50 transition-all duration-300 bg-transparent"
                >
                  Xem bộ sưu tập
                </Button>
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-up animation-delay-200">
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 via-purple-400/20 to-indigo-400/20 rounded-3xl rotate-6" />
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-indigo-400/20 to-pink-400/20 rounded-3xl -rotate-3" />
              <div className="relative bg-white rounded-3xl shadow-2xl shadow-purple-500/10 overflow-hidden">
                <img
                  src="/elegant-luxury-gift-box-with-ribbon-and-flowers--p.jpg"
                  alt="Hộp quà sang trọng Zenith Gifts"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Floating Elements */}
            <div
              className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-lg p-4 animate-bounce"
              style={{ animationDuration: "3s" }}
            >
              <span className="text-2xl">🎁</span>
            </div>
            <div
              className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg p-4 animate-bounce"
              style={{ animationDuration: "2.5s", animationDelay: "0.5s" }}
            >
              <span className="text-2xl">💝</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}