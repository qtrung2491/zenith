import { Gift, Heart, Truck, CheckCircle } from "lucide-react"

const features = [
  {
    icon: Gift,
    title: "Gói quà sang – đẹp",
    description: "Thiết kế tinh tế, chất liệu cao cấp",
  },
  {
    icon: Heart,
    title: "Thiệp viết tay",
    description: "Gửi gắm cảm xúc qua từng nét chữ",
  },
  {
    icon: Truck,
    title: "Giao nhanh",
    description: "Nhanh chóng, an toàn, đúng hẹn",
  },
  {
    icon: CheckCircle,
    title: "Giống hình 100%",
    description: "Cam kết sản phẩm như mô tả",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Về{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Zenith Gifts
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Zenith Gifts không chỉ là nơi bán quà tặng – chúng tôi là người đồng hành giúp bạn truyền tải yêu thương đến
            những người quan trọng nhất. Mỗi sản phẩm được chọn lọc kỹ càng, gói ghém cẩn thận với tất cả sự tận tâm.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-card rounded-3xl p-8 border border-border/50 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300 hover:scale-[1.03] animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 flex items-center justify-center mb-6 group-hover:from-pink-200 group-hover:via-purple-200 group-hover:to-indigo-200 transition-colors">
                <feature.icon className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
