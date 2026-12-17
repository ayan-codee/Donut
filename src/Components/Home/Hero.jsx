import React from 'react'
import { Link } from 'react-router'

const Hero = () => {
  return (
     <section id="home" className="flex flex-col items-center justify-center gap-12 pt-28 md:flex-row">
     <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

         @keyframes float-text {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(20px) }
        }
      `}</style>
          <div className="flex-1 my-10 md:my-25">
            <span className=" tracking-[3px] text-[#FF4FA3]">
              Freshly Baked Daily
            </span>

            <h1 className="mt-5 text-5xl font-light leading-tight md:text-7xl">
              Taste the Magic
              <br />
              <span className="italic text-[#FF4FA3]">in Every Bite</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-600">
              Experience the perfect crunch and the softest dough.
              Hand-glazed, locally sourced, and delivered straight to your door.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/products" className="rounded-full bg-[#FF4FA3] px-8 py-4 text-white shadow-xl transition hover:-translate-y-1">
                Order Now
              </Link>

              <a href="/#products" className="rounded-full border-2 border-[#FF4FA3] px-8 py-4 text-[#FF4FA3] transition hover:-translate-y-1">
                Explore Flavors
              </a>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center">
            <div className="absolute h-80 w-80 rounded-full bg-pink-300 opacity-40 blur-[90px]" />

            <img
              src="/images/about-img-1.webp"
              alt="Strawberry Donut"
              className="relative z-10 h-[420px] w-full rounded-[35px] object-cover sm:h-[550px]"
            />

           
          </div>
       
        </section>

  )
}

export default Hero