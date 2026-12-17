import React from 'react'
import { Link } from 'react-router'

const WhyChooseUs = () => {
  return (
     <section id="about" className="py-28">

          <div className="mb-16 text-center">
            <h2 className="text-4xl font-light md:text-7xl">
              Why choose <span className="italic text-[#FF4FA3]">Us?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-lg text-gray-600">
              From classic warm glazed rings to modern gourmet creations,
              our menu is designed to satisfy your sweet tooth.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-[1fr_1.5fr]">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/images/about-img-2.webp"
                alt="Assorted Donuts"
                className="h-full min-h-[350px] w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center rounded-3xl bg-white/50 p-8 md:p-14">
              <span className="mb-5 text-4xl text-[#FF4FA3]">♡</span>

              <h3 className="text-4xl font-light md:text-5xl">
                Artisanal Donut <span className="italic text-[#FF4FA3]">Crafting.</span>
              </h3>

              <p className="mt-6 text-lg leading-relaxed text-gray-600">
                At the heart of our bakery lies a deep love for the perfect
                dough. We carefully mix premium ingredients and apply
                time-honored rising techniques to achieve that signature texture.
              </p>

              <Link to="/products" className="mt-8 w-fit rounded-full border border-[#FF4FA3] px-7 py-3 text-[#FF4FA3] transition hover:bg-[#FF4FA3] hover:text-white">
                View Menu →
              </Link>
            </div>
          </div>

          <div className="mt-7 grid gap-7 md:grid-cols-[1.5fr_1fr]">
            <div className="flex flex-col justify-center rounded-3xl bg-white/50 p-8 md:p-14">
              <span className="mb-5 text-4xl text-[#FF4FA3]">✧</span>

              <h3 className="text-4xl font-light md:text-5xl">
                Premium Local <span className="italic text-[#FF4FA3]">Ingredients.</span>
              </h3>

              <p className="mt-6 text-lg leading-relaxed text-gray-600">
                We use only the finest locally sourced dairy, real fruit
                purees, and organic flour to create our signature treats.
                We carefully mix premium ingredients and apply time honored rising.
              </p>

              <Link to="/products" className="mt-8 w-fit rounded-full border border-[#FF4FA3] px-7 py-3 text-[#FF4FA3] transition hover:bg-[#FF4FA3] hover:text-white">
                View Menu →
              </Link>
            </div>

            <div className="overflow-hidden rounded-3xl">
              <img
                src="/images/about-img-3.webp"
                alt="Baker Glazing Donuts"
                className="h-full min-h-[350px] w-full object-cover"
              />
            </div>
          </div>
        </section>
  )
}

export default WhyChooseUs