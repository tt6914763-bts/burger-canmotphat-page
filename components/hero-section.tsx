import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-secondary via-background to-accent/20 pt-20"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 h-32 w-32 rounded-full bg-primary" />
        <div className="absolute top-40 right-20 h-24 w-24 rounded-full bg-accent" />
        <div className="absolute bottom-32 left-1/4 h-20 w-20 rounded-full bg-primary" />
        <div className="absolute bottom-20 right-1/3 h-28 w-28 rounded-full bg-accent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-balance text-4xl font-extrabold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Cắn Một Phát
              <span className="block text-primary">Chọn Burger Chuẩn Gu!</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground sm:text-xl">
              Chatbot thông minh giúp bạn chọn burger phù hợp với khẩu vị. Tư vấn món ăn, combo hấp dẫn chỉ trong vài giây!
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                size="lg"
                className="gap-2 text-lg shadow-lg transition-all hover:shadow-xl"
              >
                <MessageCircle className="h-5 w-5" />
                Bắt đầu trò chuyện
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg"
                asChild
              >
                <a href="#menu">Xem thực đơn</a>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-primary/20 blur-3xl" />
              <img
                src="/images/hero-burger.jpg"
                alt="Burger ngon tuyệt vời"
                className="relative z-10 mx-auto h-auto w-full max-w-md rounded-3xl object-cover shadow-2xl lg:max-w-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
