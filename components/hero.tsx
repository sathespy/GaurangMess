import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
  const whatsappNumber = "919834761027"
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hi%20Aparna!%20I%20would%20like%20to%20order%20from%20Gaurang%20Mess.`

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-green-50 py-20 px-4 sm:py-32">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-300/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-300/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-5xl mx-auto">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-2 heading-lg">Gaurang Mess</h1>
          <p className="text-2xl sm:text-3xl text-secondary font-bold mb-4">Pure Vegetarian</p>
          <p className="text-lg sm:text-xl text-green-700 font-semibold mb-6">Homemade Taste • Hygienic Food</p>
          <p className="text-base sm:text-lg text-foreground/70 mb-8">
            Fresh tiffins, special thalis, and customized meals made with love and care. Serving authentic Indian
            vegetarian food since day one.
          </p>
          <p className="text-sm sm:text-base text-foreground/60 mb-10 font-medium">📍 Bibwewadi</p>

          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-secondary hover:bg-orange-700 text-white font-bold text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all inline-flex"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Order on WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
