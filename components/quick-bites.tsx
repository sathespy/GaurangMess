import { Card, CardContent } from "@/components/ui/card"
import { Zap } from "lucide-react"

const bites = [
  {
    name: "Pav Bhaji",
    price: "₹70",
    description: "5 Pav + 1 Bowl Bhaji",
    image: "/images/pavbhajii.jfif",
  },
  {
    name: "Misal Pav",
    price: "₹70",
    description: "5 Pav + 1 Bowl Curry",
    image: "/images/misal.jpeg",
  },
  {
    name: "Idli Sambar",
    price: "₹70",
    description: "5 Idli + Sambar + Chutney",
    image: "/idli-sambar.png",
  },
  {
    name: "Biryani",
    price: "₹70",
    description: "Fragrant & flavorful",
    image: "/vegetarian-biryani.jpg",
  },
  {
    name: "Pulav",
    price: "₹70",
    description: "Light & aromatic",
    image: "/vegetarian-pulav.jpg",
  },
]

export default function QuickBites() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white via-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-foreground mb-4 heading-lg">
            <Zap className="w-10 h-10 text-secondary inline mr-3" />
            Daily Quick Bites
          </h2>
          <p className="text-xl text-secondary font-semibold">Fast, tasty, and always fresh</p>
          <p className="text-lg font-semibold text-orange-600 mt-3">Available for Bulk Orders (8+ People)</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bites.map((bite, idx) => (
            <Card
              key={idx}
              className="border-3 border-secondary/40 hover:border-secondary hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden group cursor-pointer bg-white"
            >
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <img
                  src={bite.image || "/placeholder.svg"}
                  alt={bite.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-foreground heading">{bite.name}</h3>
                  <span className="text-3xl font-bold text-secondary">{bite.price}</span>
                </div>
                <p className="text-foreground/70 font-medium">{bite.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
