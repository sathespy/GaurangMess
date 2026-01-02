import Header from "@/components/header"
import Hero from "@/components/hero"
import TiffinPlans from "@/components/tiffin-plans"
import ThaliSpecials from "@/components/thali-specials"
import QuickBites from "@/components/quick-bites"
import BulkDelivery from "@/components/bulk-delivery"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <TiffinPlans />
      <ThaliSpecials />
      <QuickBites />
      <BulkDelivery />
      <Footer />
    </main>
  )
}
