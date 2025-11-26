import { Gift, MessageSquareHeart, PartyPopper } from "lucide-react"

const steps = [
  {
    step: 1,
    icon: Gift,
    title: "Chọn quà",
    description: "Khám phá bộ sưu tập và chọn set quà phù hợp với người nhận",
  },
  {
    step: 2,
    icon: MessageSquareHeart,
    title: "Gửi lời nhắn",
    description: "Viết lời nhắn yêu thương, chúng tôi sẽ viết tay lên thiệp",
  },
  {
    step: 3,
    icon: PartyPopper,
    title: "Người ấy nhận quà",
    description: "Món quà được giao tận tay với niềm vui bất ngờ",
  },
]

export function ProcessSteps() {
  return (
    <section id="process" className="py-24 bg-gradient-to-b from-background to-purple-50/50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Quy trình{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              đặt quà
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">Chỉ 3 bước đơn giản để gửi yêu thương</p>
        </div>

        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-pink-200 via-purple-200 to-indigo-200 -translate-y-1/2" />

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={step.step} className="relative animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="bg-card rounded-3xl p-8 border border-border/50 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300 hover:scale-[1.03] text-center">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                    {step.step}
                  </div>

                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 flex items-center justify-center mx-auto mb-6 mt-4">
                    <step.icon className="w-10 h-10 text-purple-600" />
                  </div>

                  <h3 className="text-xl font-semibold text-card-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
