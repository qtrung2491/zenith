"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const feedbacks = [
  {
    id: 1,
    name: "Ngọc Anh",
    avatar: "/young-vietnamese-woman-smiling-portrait.jpg",
    content:
      "Mình đã đặt set quà sinh nhật cho người yêu và thực sự rất hài lòng! Gói quà đẹp, giao hàng nhanh, thiệp viết tay cực kỳ tâm lý. Sẽ ủng hộ tiếp!",
    rating: 5,
  },
  {
    id: 2,
    name: "Minh Tuấn",
    avatar: "/young-vietnamese-man-smiling-portrait.jpg",
    content:
      "Lần đầu đặt quà online mà thấy ưng ý quá! Sản phẩm giống hình 100%, đóng gói cẩn thận. Mẹ mình nhận được vui lắm. Cảm ơn Zenith Gifts nhiều!",
    rating: 5,
  },
  {
    id: 3,
    name: "Thu Hà",
    avatar: "/young-vietnamese-woman-professional-portrait.jpg",
    content:
      "Dịch vụ tuyệt vời! Mình đặt gấp cho ngày 20/10 mà vẫn giao kịp, quà đẹp lung linh. Nhân viên tư vấn nhiệt tình. 10 điểm không có nhưng!",
    rating: 5,
  },
]

export function FeedbackCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % feedbacks.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + feedbacks.length) % feedbacks.length)
  }

  return (
    <section id="feedback" className="py-24 bg-background">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Khách hàng{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              nói gì
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">Những đánh giá chân thực từ khách hàng của chúng tôi</p>
        </div>

        <div className="relative">
          {/* Desktop View - Show all cards */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {feedbacks.map((feedback, index) => (
              <div
                key={feedback.id}
                className="bg-card rounded-3xl p-8 border border-border/50 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Quote className="w-10 h-10 text-purple-200 mb-4" />
                <p className="text-card-foreground mb-6 leading-relaxed">{feedback.content}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img
                      src={feedback.avatar || "/placeholder.svg"}
                      alt={feedback.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">{feedback.name}</p>
                    <div className="flex gap-0.5">
                      {[...Array(feedback.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400">
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile View - Carousel */}
          <div className="md:hidden">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-300"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {feedbacks.map((feedback) => (
                  <div key={feedback.id} className="w-full flex-shrink-0 px-2">
                    <div className="bg-card rounded-3xl p-8 border border-border/50">
                      <Quote className="w-10 h-10 text-purple-200 mb-4" />
                      <p className="text-card-foreground mb-6 leading-relaxed">{feedback.content}</p>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden">
                          <img
                            src={feedback.avatar || "/placeholder.svg"}
                            alt={feedback.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-card-foreground">{feedback.name}</p>
                          <div className="flex gap-0.5">
                            {[...Array(feedback.rating)].map((_, i) => (
                              <span key={i} className="text-yellow-400">
                                ★
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center items-center gap-4 mt-6">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full border-purple-200 hover:bg-purple-50 bg-transparent"
                onClick={prevSlide}
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <div className="flex gap-2">
                {feedbacks.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentIndex ? "bg-purple-500" : "bg-purple-200"
                    }`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full border-purple-200 hover:bg-purple-50 bg-transparent"
                onClick={nextSlide}
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
