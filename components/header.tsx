"use client"

import { Phone, MapPin } from "lucide-react"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 via-amber-400 to-green-500 shadow-2xl animate-slide-down">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 group">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg animate-bounce-gentle">
            <span className="text-3xl">🍃</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white heading group-hover:drop-shadow-lg transition-all duration-300">
              Gaurang Mess
            </h1>
            <p className="text-sm text-white/95 font-semibold tracking-wide">Pure Vegetarian</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <div
            className="flex items-center gap-2 text-white font-medium hover:text-white/90 transition-colors animate-fade-in-right"
            style={{ animationDelay: "0.1s" }}
          >
            <MapPin className="w-5 h-5" />
            <span>Bibwewadi</span>
          </div>
          <a
            href="tel:9834761027"
            className="flex items-center gap-2 bg-white text-green-700 px-6 py-3 rounded-full font-bold hover:scale-110 hover:shadow-xl transition-all duration-300 animate-fade-in-right group/btn"
            style={{ animationDelay: "0.2s" }}
          >
            <Phone className="w-4 h-4 group-hover/btn:animate-bounce-gentle" />
            <span>9834761027</span>
          </a>
        </div>

        <div className="md:hidden">
          <a
            href="tel:9834761027"
            className="bg-white text-green-700 px-4 py-2 rounded-full font-bold text-sm hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Call Now
          </a>
        </div>
      </div>
    </header>
  )
}
