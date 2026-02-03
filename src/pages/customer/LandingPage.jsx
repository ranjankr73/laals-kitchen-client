import StatusBanner from "../../components/common/StatusBanner"
import Navbar from "../../components/layout/Navbar"
import Footer from "../../components/layout/Footer"
import Hero from "../../components/layout/Hero"
import Categories from "../../components/layout/Categories"
import WhyChooseUs from "../../components/layout/WhyChooseUs"
import PopularItems from "../../components/layout/PopularItems"
import HowItWorks from "../../components/layout/HowItWorks"

export default function LandingPage() {
  
  
  return (
    <div className="relative min-h-screen bg-[#FFF1E8] text-neutral-900">
      
      {/* Global Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-lg h-128 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-md h-112 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-120 h-120 bg-amber-300/20 rounded-full blur-3xl" />
      </div>

      <div className="sticky top-0 z-100">
        {/* <StatusBanner /> */}
        <Navbar />
      </div>

      {/* Content */}
      <main className="relative z-10">
        <Hero />
        <Categories />
        <WhyChooseUs />
        <PopularItems />
        <HowItWorks />
        <Footer />
      </main>
    </div>
  )
}
