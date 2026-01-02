import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Flame, Check } from "lucide-react"

const thaliOptions = [
  {
    title: "Everyday Thali",
    price: "₹120",
    description: "Our daily special - comforting and satisfying",
    items: ["Dal Rice", "Chappati", "1 Bhaji (Mix Veg)", "Paix Veg", "Papad", "Sweet (Halwa)"],
    color: "bg-green-50 border-green-300",
  },
  {
    title: "Special Maharaja Thali",
    price: "₹150",
    description: "Premium feast - our signature experience",
    items: [
      "Dal Rice",
      "Massel Bhaat",
      "Puri/Chappati",
      "2 Bhaji (Sukhi & Batata, Matar Paneer, or Kofta)",
      "Batki Usal",
      "Salad",
      "Papad",
      "Lonche",
    ],
    color: "bg-orange-50 border-orange-300",
    featured: true,
  },
]

const desserts = [
  { name: "Gulab Jamun", image: "/images/gulab-jamun.png" },
  { name: "Kheer", image: "/images/kheer.png" },
]

export default function ThaliSpecials() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-amber-50 to-orange-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-foreground mb-4 heading-lg">
            <Flame className="w-10 h-10 text-secondary inline mr-3" />
            Thali Specials
          </h2>
          <p className="text-xl text-secondary font-semibold">Complete meals with all the flavors you crave</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {thaliOptions.map((thali, idx) => (
            <div key={idx} className={thali.featured ? "md:scale-105 md:col-span-1" : ""}>
              <Card
                className={`border-3 ${thali.color} hover:shadow-2xl transition-all duration-300 overflow-hidden h-full ${thali.featured ? "ring-4 ring-secondary" : ""}`}
              >
                {thali.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-secondary text-white px-6 py-2 rounded-full text-sm font-bold">
                    ⭐ Most Popular
                  </div>
                )}
                <CardHeader
                  className={`bg-gradient-to-r ${thali.featured ? "from-secondary/20 to-orange-200" : "from-green-200/20 to-green-100"}`}
                >
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-3xl text-foreground heading">{thali.title}</CardTitle>
                    <span className="text-4xl font-bold text-secondary">{thali.price}</span>
                  </div>
                  <p className="text-foreground/70 mt-2 italic">{thali.description}</p>
                </CardHeader>
                <CardContent className="pt-8">
                  <ul className="space-y-3">
                    {thali.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="text-foreground/80 flex items-start gap-3 font-medium">
                        <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5 font-bold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-orange-200 via-yellow-100 to-green-100 rounded-3xl p-12 border-4 border-secondary">
          <h3 className="text-3xl font-bold text-foreground mb-6 text-center heading">Dessert Specials Included</h3>
          <div className="flex flex-col md:flex-row justify-center gap-8">
            {desserts.map((dessert, idx) => (
              <div
                key={idx}
                className="text-center bg-white rounded-2xl p-6 shadow-lg border-2 border-secondary hover:shadow-xl transition-all"
              >
                <div className="relative h-40 w-40 mx-auto mb-4 rounded-lg overflow-hidden">
                  <img
                    src={dessert.image || "/placeholder.svg"}
                    alt={dessert.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-bold text-foreground text-lg heading">{dessert.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
