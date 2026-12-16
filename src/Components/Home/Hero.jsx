import React from 'react'

const Hero = () => {
  return (
     <section id="home" className="flex flex-col items-center justify-center gap-12 pt-28 md:flex-row">

          <div className="flex-1">
            <span className=" tracking-[3px] text-[#FF4FA3]">
              Freshly Baked Daily
            </span>

            <h1 className="mt-5 text-6xl font-light leading-tight md:text-7xl">
              Taste the Magic
              <br />
              <span className="italic text-[#FF4FA3]">in Every Bite</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-600">
              Experience the perfect crunch and the softest dough.
              Hand-glazed, locally sourced, and delivered straight to your door.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#products" className="rounded-full bg-[#FF4FA3] px-8 py-4 text-white shadow-xl transition hover:-translate-y-1">
                Order Now
              </a>

              <a href="#products" className="rounded-full border-2 border-[#FF4FA3] px-8 py-4 text-[#FF4FA3] transition hover:-translate-y-1">
                Explore Flavors
              </a>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center">
            <div className="absolute h-80 w-80 rounded-full bg-pink-300 opacity-40 blur-[90px]" />

            <img
              src="/images/donut1.png"
              alt="Strawberry Donut"
              className="relative z-10 w-full max-w-lg animate-[float_4s_ease-in-out_infinite]"
            />

            <span className="absolute left-0 top-10 z-20 rounded-full bg-[#E60073] px-6 py-4 text-lg text-white shadow-xl">
              50+ Flavors
            </span>

            <span className="absolute bottom-10 right-0 z-20 rounded-full bg-[#E60073] px-6 py-4 text-sm text-white shadow-xl md:text-lg">
              200+ Orders Completed
            </span>
          </div>
        </section>

  )
}

export default Hero