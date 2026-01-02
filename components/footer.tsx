import { MessageCircle, Phone, MapPin } from "lucide-react"

export default function Footer() {
  const whatsappNumber = "919834761027"
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hi%20Aparna!%20I%20would%20like%20to%20place%20an%20order.`

  return (
    <footer className="bg-gradient-to-b from-foreground to-black text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-bold mb-4 heading-lg">Gaurang Mess</h4>
            <p className="text-secondary font-bold text-lg mb-2">Pure Vegetarian • Homemade Taste</p>
            <p className="text-white/70">Fresh, delicious, and made with love for every customer</p>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-6 heading">Quick Links</h4>
            <ul className="space-y-3 text-white/80">
              <li>
                <a href="#tiffins" className="hover:text-secondary transition-colors font-medium">
                  Daily Tiffins
                </a>
              </li>
              <li>
                <a href="#thalis" className="hover:text-secondary transition-colors font-medium">
                  Special Thalis
                </a>
              </li>
              <li>
                <a href="#bites" className="hover:text-secondary transition-colors font-medium">
                  Quick Bites
                </a>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-6 heading">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="tel:+919834761027" className="hover:text-secondary transition-colors font-medium">
                  +91 98347 61027
                </a>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3">
                <MessageCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors font-medium"
                >
                  Order on WhatsApp
                </a>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="font-medium">Bibwewadi, Pune</span>
              </div>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-6 heading">Visit Us</h4>
            <div className="rounded-xl overflow-hidden border-2 border-white/20 h-48 shadow-lg mb-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.216481300704!2d73.86083697385804!3d18.47385087060237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2eb170bac0da9%3A0x6291f5b9c7481010!2sGaurang%20Mess!5e0!3m2!1sen!2sin!4v1767358914129!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>
            <a
              href="https://maps.app.goo.gl/RjdGpV4NuFmPeyAk7"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-white transition-colors font-bold flex items-center justify-center md:justify-start gap-2"
            >
              <MapPin className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="text-center">
            <p className="text-white/80 mb-2 font-medium">
              <strong>Owner:</strong> Aparna Sathe
            </p>
            <p className="text-secondary font-bold mb-2">Jain Orders & Customizations Welcome!</p>
            <p className="text-white/50 text-sm">© 2025 Gaurang Mess. Made with ❤️ for vegetarian food lovers.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
