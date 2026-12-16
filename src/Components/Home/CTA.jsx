import React from 'react'

const CTA = () => {
  return (
 <section id="services" className="relative overflow-hidden py-32 text-center">

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="uppercase tracking-[4px]">
              Artisanally Glazed
            </span>

            <h2 className="mt-6 text-5xl font-light leading-tight md:text-7xl">
              Elevated Flavors,
              <br />
              Refined <span className="italic text-[#FF4FA3]">For You.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-gray-600">
              Experience a new standard of indulgence with our freshly
              crafted donuts, made daily with love and care.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">
              <a href="#products" className="rounded-full bg-[#FF4FA3] px-9 py-4 text-white transition hover:bg-[#E60073]">
                View Collection
              </a>

              <a href="#about" className="rounded-full border border-[#FF4FA3] px-9 py-4 text-[#FF4FA3] transition hover:bg-[#FF4FA3] hover:text-white">
                Our Story
              </a>
            </div>
          </div>

          <img src="/images/donut2.png" alt="" className="pointer-events-none absolute -left-52 top-0 hidden w-96 opacity-20 md:block" />
          <img src="/images/donut2.png" alt="" className="pointer-events-none absolute -right-52 top-0 hidden w-96 -scale-x-100 opacity-20 md:block" />
        </section>
          )
}

export default CTA