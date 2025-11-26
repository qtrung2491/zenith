export function EmotionalSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-pink-300/20 to-purple-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-purple-300/20 to-indigo-300/20 rounded-full blur-3xl" />

      <div className="relative max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative animate-fade-up">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/20">
              <img
                src="/hands-opening-gift-box-with-soft-light-warm-emotio.jpg"
                alt="Khoảnh khắc mở hộp quà"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 animate-fade-up animation-delay-200">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              Gửi quà,
              <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                {" "}
                gửi cảm xúc
              </span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Mỗi món quà từ Zenith Gifts đều mang theo một câu chuyện, một tình cảm, một lời nhắn gửi. Chúng tôi tin
              rằng điều quan trọng không chỉ là món quà – mà là khoảnh khắc người nhận cảm nhận được tình yêu thương của
              bạn.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hãy để chúng tôi giúp bạn tạo nên những khoảnh khắc đáng nhớ.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                    <img
                      src={`/happy-customer-avatar-.jpg?height=40&width=40&query=happy customer avatar ${i}`}
                      alt="Customer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <p className="font-semibold text-foreground">1000+ khách hàng</p>
                <p className="text-sm text-muted-foreground">đã tin tưởng Zenith Gifts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
