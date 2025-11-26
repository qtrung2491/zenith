import { Gift, Facebook, Instagram, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative bg-foreground text-background">
      {/* Gradient Line */}
      <div className="h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500" />

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-400 flex items-center justify-center">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold">Zenith Gifts</span>
            </div>
            <p className="text-background/70 max-w-md leading-relaxed">
              Zenith Gifts – Nơi mỗi món quà đều mang theo một câu chuyện. Chúng tôi cam kết mang đến những sản phẩm
              chất lượng nhất, dịch vụ tận tâm nhất để bạn gửi trọn yêu thương.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <span className="text-sm text-background/50">Tiêu chí:</span>
              <span className="text-sm px-3 py-1 rounded-full bg-background/10">Tận tâm</span>
              <span className="text-sm px-3 py-1 rounded-full bg-background/10">Chất lượng</span>
              <span className="text-sm px-3 py-1 rounded-full bg-background/10">Yêu thương</span>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Liên hệ</h4>
            <div className="space-y-3 text-background/70">
              <p>📍 TP.Hà Nội, Việt Nam</p>
              <p>📞 0123 456 789</p>
              <p>✉️ hello@zenithgifts.vn</p>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Kết nối</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-background/10 flex items-center justify-center hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-indigo-500 transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-background/10 flex items-center justify-center hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-indigo-500 transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-background/10 flex items-center justify-center hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-indigo-500 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">© 2025 Zenith Gifts. Tất cả quyền được bảo lưu.</p>
          <div className="flex gap-6 text-sm text-background/50">
            <a href="#" className="hover:text-background transition-colors">
              Chính sách bảo mật
            </a>
            <a href="#" className="hover:text-background transition-colors">
              Điều khoản sử dụng
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
