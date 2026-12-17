
import { Link } from "react-router";

export default function About() {
  return (
    <main className="bg-[#FFF0F6] text-[#1a1a1a]">

      {/* Our Story */}
      <section className="px-6 py-24 mt-10">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div>
            <span className="mb-6 block text-sm font-bold tracking-[4px] text-[#FF4FA3]">
              SINCE 2024
            </span>

            <h1 className="text-5xl leading-[1.1] font-light sm:text-6xl">
              Crafting Moments of
              <span className="mt-2 block font-serif italic text-[#FF4FA3]">
                Pure Happiness.
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-lg leading-relaxed text-[#555]">
              What started in a small home kitchen has grown into a
              sanctuary for donut lovers. We believe in fresh dough,
              hand-dipped glazes, and flavors that tell a story.
              Every bite is a balance of crunch, fluff, and magic.
            </p>

            <Link
              to="/products"
              className="mt-9 inline-block rounded-full bg-[#FF4FA3] px-9 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#1a1a1a]"
            >
              Explore Our Donuts
            </Link>
          </div>

          <div className="relative">
            <img
              src="/images/about-img-2.webp"
              alt="Freshly made donuts"
              className="relative z-10 h-[420px] w-full rounded-[35px] object-cover sm:h-[550px]"
            />

            <div className="absolute -top-5 -right-5 h-full w-full rounded-[35px] bg-[#FF4FA3]/20" />

            <div className="absolute -bottom-7 -left-5 z-20 rounded-3xl bg-white px-8 py-6 shadow-xl">
              <h3 className="text-3xl font-bold text-[#FF4FA3]">100%</h3>
              <p className="text-xs font-bold tracking-widest">ARTISANAL</p>
            </div>
          </div>

        </div>
      </section>

      {/* Bento Section */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14">
            <span className="text-sm font-bold tracking-[4px] text-[#FF4FA3]">
              WHAT MAKES US SPECIAL
            </span>

            <h2 className="mt-5 text-5xl font-light sm:text-7xl">
              The Heart of
              <span className="block font-serif italic text-[#FF4FA3]">
                the Glaze.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            <div className="group   rounded-[30px] bg-[#1a1a1a] p-8 text-white transition duration-500 hover:-translate-y-2 md:col-span-2">
              <span className="text-xs font-bold tracking-[3px] text-[#FF4FA3]">
                01 / THE CRAFT
              </span>

              <h3 className="mt-8 text-4xl font-light">
                Cloud-Like
                <span className="font-serif italic text-[#FF4FA3]">
                  {" "}Fermentation.
                </span>
              </h3>

              <p className="mt-5 max-w-lg leading-relaxed text-white/60">
                Our dough isn't rushed. It rests for 24 hours,
                allowing the flavor to develop and the texture
                to become incredibly light.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-[30px] bg-[#FFF0F6] p-8 transition duration-500 hover:-translate-y-2">
              <span className="text-xs font-bold tracking-[3px] text-[#FF4FA3]">
                02 / THE SCIENCE
              </span>

              <h3 className="mt-8 text-4xl font-light">
                The Alchemy of
                <span className="font-serif italic text-[#FF4FA3]">
                  {" "}Flavors.
                </span>
              </h3>

              <p className="mt-5 leading-relaxed text-[#555]">
                Every glaze is carefully crafted to create
                the perfect taste and texture.
              </p>

              <div className="absolute -right-12 -bottom-16 h-48 w-48 rounded-full bg-[#FF4FA3]/20 blur-2xl transition duration-500 group-hover:scale-150" />
            </div>

            <div className="group rounded-[30px] border border-gray-200 bg-white p-8 transition duration-500 hover:-translate-y-2">
              <span className="text-xs font-bold tracking-[3px] text-[#FF4FA3]">
                03 / THE ART
              </span>

              <h3 className="mt-8 text-4xl font-light">
                Hand
                <span className="font-serif italic text-[#FF4FA3]">
                  {" "}Painted.
                </span>
              </h3>

              <p className="mt-5 leading-relaxed text-[#555]">
                Every sprinkle and finishing touch is
                carefully placed by hand.
              </p>
            </div>

            <div className="group rounded-[30px] bg-[#FF4FA3] p-8 text-white transition duration-500 hover:-translate-y-2">
              <span className="text-xs font-bold tracking-[3px]">
                04 / THE VIBE
              </span>

              <h3 className="mt-8 text-4xl font-light">
                Baked
                <span className="font-serif italic">
                  {" "}Daily.
                </span>
              </h3>

              <p className="mt-5 leading-relaxed text-white/80">
                Freshness comes first. Every day brings
                a new batch of happiness.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <span className="text-sm font-bold tracking-[4px] text-[#FF4FA3]">
              OUR PROMISE
            </span>

            <h2 className="mt-5 text-5xl font-light sm:text-6xl">
              Made with Love,
              <span className="block font-serif italic text-[#FF4FA3]">
                Served with Joy.
              </span>
            </h2>
          </div>

          <div className="grid  mt-20 gap-12 md:grid-cols-2">

            <img
              src="/images/about-img-2.webp"
              alt="Assorted gourmet donuts"
              className="h-[420px] w-full rounded-[30px] object-cover"
            />

            <div className="space-y-12">

              <div className="p-5">
                <span className="text-3xl text-[#FF4FA3]">♡</span>
                <h3 className="mt-4 text-3xl font-light">
                  Artisanal Donut Crafting.
                </h3>
                <p className="mt-4 md:text-lg leading-relaxed text-[#555]">
                  We carefully mix quality ingredients and use
                  thoughtful baking techniques to create soft,
                  delicious donuts with every batch .From rich chocolate to fruity glazes,
                  we focus on quality ingredients and
                  flavors in every creation.
                </p>
                
              </div>

            
            </div>
          </div>

          <div className="mt-20 grid items-center gap-12 md:grid-cols-2">

            <div className="order-2 md:order-1">
              <span className="text-3xl text-[#FF4FA3]">♡</span>

              <h3 className="mt-4 text-4xl font-light">
                Signature Baking Rituals.
              </h3>

              <p className="mt-5 max-w-lg leading-relaxed text-[#555]">
                Every batch starts with carefully prepared dough,
                delicious glazes, and a passion for creating
                something special. We put our heart into
                every single donut.
              </p>

              <Link
                to="/products"
                className="mt-8 inline-block border-b-2 border-[#FF4FA3] pb-2 font-semibold transition hover:text-[#FF4FA3]"
              >
                Discover Our Menu ↗
              </Link>
            </div>

            <img
              src="/images/about-img-3.webp"
              alt="Baker glazing donuts"
              className="order-1 h-[420px] w-full rounded-[30px] object-cover md:order-2"
            />

          </div>
        </div>
      </section>

    </main>
  );
}
