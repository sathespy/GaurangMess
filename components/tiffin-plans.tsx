import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Leaf } from "lucide-react"

const tiffinPlans = [
  {
    title: "Half Tiffin",
    price: "₹50",
    color: "bg-blue-50 border-blue-300",
    includes: ["3 Chappati", "1 Bowl Sabji"],
  },
  {
    title: "Full Tiffin",
    price: "₹70",
    color: "bg-green-50 border-green-300",
    featured: true,
    includes: ["3 Chappati", "1 Bowl Sabji", "1 Bowl Dal/Curry", "1 Bowl Rice"],
  },
  {
    title: "Customized Half",
    price: "₹60",
    color: "bg-yellow-50 border-yellow-300",
    includes: ["Custom Chapati/Bhakri", "Sabji of Your Choice"],
  },
]

export default function TiffinPlans() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-foreground mb-4 heading-lg">Daily Tiffins</h2>
          <p className="text-xl text-secondary font-bold">Fresh meals delivered hot & ready</p>
          <p className="text-lg font-semibold text-green-700 mt-4 flex items-center justify-center gap-2">
            <Leaf className="w-5 h-5" />
            Jain Tiffins Available
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiffinPlans.map((plan, idx) => (
            <div key={idx} className={`relative group ${plan.featured ? "md:scale-105" : ""}`}>
              <Card
                className={`border-2 ${plan.color} h-full shadow-lg hover:shadow-2xl transition-all duration-300 ${plan.featured ? "ring-2 ring-secondary" : ""}`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-secondary text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground heading">{plan.title}</CardTitle>
                  <div className="text-4xl font-bold text-secondary mt-2">{plan.price}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.includes.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-600 font-bold flex-shrink-0 mt-0.5" />
                        <span className="text-foreground/80 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-orange-100 to-green-100 rounded-3xl p-8 border-2 border-orange-300">
          <h3 className="text-2xl font-bold text-foreground mb-4 heading">Available Add-ons</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="font-bold text-secondary text-lg">Extra Chappati</p>
              <p className="text-foreground/70">₹8 each</p>
            </div>
            <div>
              <p className="font-bold text-secondary text-lg">Paneer Sabji</p>
              <p className="text-foreground/70">+ ₹20</p>
            </div>
            <div>
              <p className="font-bold text-secondary text-lg">Bhakri</p>
              <p className="text-foreground/70">+ ₹20</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
