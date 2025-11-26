import { Button } from "@/components/ui/button"
import { ArrowRight, Heart } from "lucide-react"
import { OrderDialog } from "@/components/order-dialog"

export function CtaSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.15),transparent_50%)]" />

      <div className="relative max-w-[1200px] mx-auto px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <Heart className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">Gửi yêu thương ngay hôm nay</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight text-balance">
            Sẵn sàng làm người ấy vui chưa?
          </h2>

          <p className="text-lg text-white/80">Chỉ một click để bắt đầu hành trình gửi gắm yêu thương</p>

          <OrderDialog>
  <Button
    size="lg"
    className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 text-white border-0 rounded-2xl px-8 py-6 text-lg font-semibold shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 hover:scale-[1.03]"
  >
    Đặt quà ngay
    <ArrowRight className="ml-2 w-5 h-5" />
  </Button>
</OrderDialog>
        </div>
      </div>
    </section>
  )
}
