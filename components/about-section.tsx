import { Sparkles, Heart, Clock } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Nguyên liệu tươi",
    description: "100% nguyên liệu tươi mới mỗi ngày, không bảo quản đông lạnh",
  },
  {
    icon: Heart,
    title: "Công thức độc quyền",
    description: "Sốt đặc biệt và công thức riêng chỉ có tại Burger Cắn 1 Phát",
  },
  {
    icon: Clock,
    title: "Phục vụ nhanh",
    description: "Chỉ 5-7 phút để có burger nóng hổi trên tay bạn",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Image */}
          <div className="flex-1">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-accent/30 blur-2xl" />
              <img
                src="/images/about-burger.jpg"
                alt="Cửa hàng Burger Cắn 1 Phát"
                className="relative z-10 h-auto w-full rounded-3xl object-cover shadow-xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Câu Chuyện Của Chúng Tôi
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Burger Cắn 1 Phát</strong> ra đời từ niềm đam mê với những chiếc burger hoàn hảo. Chúng tôi tin rằng một chiếc burger ngon không chỉ là thức ăn mà còn là trải nghiệm tuyệt vời.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Với chatbot <strong className="text-primary">BurgerBot</strong>, chúng tôi mang đến trải nghiệm đặt hàng thông minh, giúp bạn chọn đúng món phù hợp với khẩu vị chỉ trong vài giây!
            </p>

            {/* Features */}
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="text-center sm:text-left">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 sm:mx-0">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
