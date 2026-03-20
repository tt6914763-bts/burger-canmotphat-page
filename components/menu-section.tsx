import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const menuItems = [
  {
    id: 1,
    name: "Cheese Burger",
    description: "Thịt bò tươi, phô mai cheddar béo ngậy, rau tươi giòn tan",
    price: "59.000đ",
    image: "/images/cheese-burger.jpg",
    badge: "Bán chạy",
  },
  {
    id: 2,
    name: "Beef Burger",
    description: "Thịt bò Úc 100%, nướng than hoa, sốt đặc biệt",
    price: "69.000đ",
    image: "/images/beef-burger.jpg",
    badge: "Đặc biệt",
  },
  {
    id: 3,
    name: "Chicken Burger",
    description: "Gà rán giòn rụm, sốt mayo tự làm, salad tươi",
    price: "55.000đ",
    image: "/images/chicken-burger.jpg",
    badge: null,
  },
  {
    id: 4,
    name: "Double Burger",
    description: "2 lớp thịt bò, 2 lớp phô mai, cho người thích ăn đậm",
    price: "89.000đ",
    image: "/images/double-burger.jpg",
    badge: "Khổng lồ",
  },
]

export function MenuSection() {
  return (
    <section id="menu" className="bg-muted/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Thực Đơn Burger
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Những món burger ngon nhất, được yêu thích nhất
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {menuItems.map((item) => (
            <Card
              key={item.id}
              className="group overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {item.badge && (
                  <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
                    {item.badge}
                  </Badge>
                )}
              </div>
              <CardContent className="p-5">
                <h3 className="text-xl font-bold text-foreground">{item.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {item.description}
                </p>
                <p className="mt-4 text-2xl font-bold text-primary">{item.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
