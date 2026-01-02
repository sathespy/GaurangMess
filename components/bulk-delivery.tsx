import { AlertCircle, Truck } from "lucide-react"

export default function BulkDelivery() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-green-50 to-emerald-50">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 border-4 border-green-400 rounded-3xl p-8 sm:p-16 shadow-2xl">
          <div className="flex items-start gap-6 mb-8">
            <Truck className="w-12 h-12 text-secondary flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 heading">Bulk Delivery Service</h3>
              <p className="text-lg text-foreground/80 mb-8 leading-relaxed font-medium">
                Looking to feed a group or organization? We offer special bulk delivery for orders of{" "}
                <strong className="text-secondary text-xl">3 or more tiffins</strong>! Contact us for group orders and
                special pricing.
              </p>

              <div className="bg-white rounded-2xl p-8 border-2 border-secondary">
                <p className="font-bold text-foreground mb-6 flex items-center gap-3 text-lg">
                  <AlertCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                  We serve the following areas:
                </p>
                <div className="grid sm:grid-cols-3 gap-6">
                  {[
                    { area: "Sukh Sagar", emoji: "🏘️" },
                    { area: "VIT College", emoji: "🎓" },
                    { area: "Dhankawadi", emoji: "🏘️" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-foreground/80 font-medium">
                      <span className="text-3xl">{item.emoji}</span>
                      <span>{item.area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
