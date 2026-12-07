
import { useEffect, useState } from 'react'

import FeaturedCars from '../components/Featuredcars'
import Hero from '../components/hero'
import Services from '../components/Services'
import WhyChoose from '../components/WhyChoose'

export default function Home() {
  const [showPopup, setShowPopup] = useState(false)

  // Apna mobile number yahan dalein
  const phoneNumber = '918866777110'

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="bg-white font-[Inter,sans-serif] text-black">

      <Hero />
      <WhyChoose />
      <FeaturedCars />
      <Services />

      {/* Booking Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-3">

          <div className="relative w-full max-w-[550px]">

            {/* Close Button */}
            
{/* Premium Close Button */}
<button
  onClick={() => setShowPopup(false)}
  aria-label="Close popup"
  className="absolute -right-3 -top-3 z-30 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-black/80 text-white shadow-[0_4px_20px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:scale-110 hover:bg-red-600 active:scale-90"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="23"
    height="23"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
</button>

            {/* Popup Image */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">

              <img
                src="/popup.jpeg"
                alt="Lucky Travels - Call Now or WhatsApp for Quick Booking"
                className="block h-auto w-full"
              />

              {/* Call Now Click Area */}
              <a
                href={`tel:+${phoneNumber}`}
                className="absolute bottom-[2%] left-[3%] z-10 h-[18%] w-[47%]"
                aria-label="Call Lucky Travels"
              />

              {/* WhatsApp Click Area */}
              <a
                href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
                  'Hello Lucky Travels, I want to book a cab.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-[2%] right-[3%] z-10 h-[18%] w-[47%]"
                aria-label="Book on WhatsApp"
              />

            </div>

          </div>
        </div>
      )}

    </main>
  )
}



// import FeaturedCars from '../components/Featuredcars'
// import Hero from '../components/hero'
// import Services from '../components/Services'
// import WhyChoose from '../components/WhyChoose'


// export default function Home() {
//   return (
//     <main className="bg-white font-[Inter,sans-serif] text-black">
//       <Hero />
//       <WhyChoose/>
//       <FeaturedCars/>
//       <Services/>
//     </main>
//   )
// }