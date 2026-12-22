
import { useRef } from "react";
import { Link } from "react-router";

const services = [
  {
    number: "01",
    title: "Artisanal Baking",
    description:
      "Every donut is carefully crafted using quality ingredients, fresh dough and thoughtful baking techniques.",
    icon: "✳",
  },
  {
    number: "02",
    title: "Custom Designs",
    description:
      "Make your celebrations special with personalized donuts, custom colors, creative toppings and unique flavors.",
    icon: "♡",
  },
  {
    number: "03",
    title: "Fresh Delivery",
    description:
      "Enjoy your favorite treats delivered right to your doorstep, carefully packed and ready to enjoy.",
    icon: "↗",
  },
  {
    number: "04",
    title: "Dietary Options",
    description:
      "We aim to make every occasion sweeter with a variety of options for different tastes and preferences.",
    icon: "✧",
  },
  {
    number: "05",
    title: "Event Catering",
    description:
      "From birthdays to special gatherings, bring something memorable to your events with our donut collections.",
    icon: "⌖",
  },
  {
    number: "06",
    title: "Donut Subscription",
    description:
      "Discover new flavors regularly with curated donut boxes made for people who love trying something different.",
    icon: "◷",
  },
];

export default function Services() {
    const serviceContainer = useRef(null)
         function scrollToSer(){
          serviceContainer.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",     
      });
          }
  return (
    <main className="overflow-hidden bg-[#FFF0F6] text-[#1a1a1a]">

      {/* Hero */}
      <section className="relative px-6 pb-24 pt-32 sm:pt-40">
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#FF4FA3]/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div className="z-10">
            <span className="text-xs font-bold uppercase tracking-[4px] text-[#FF4FA3]">
              More than just donuts
            </span>

            <h1 className="mt-8 text-5xl leading-[1.05] font-light tracking-tight sm:text-7xl lg:text-[82px]">
              Quality That
              <br />
              Makes Every
              <span className="block font-serif italic text-[#FF4FA3]">
                Moment Sweeter.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-lg  text-[#777]">
              From handcrafted creations to unforgettable celebrations,
              we're here to make every donut experience a little more special.
            </p>

            <div className="mt-9 flex  gap-2">
              <button
                onClick={()=>scrollToSer()}
                className="rounded-full bg-[#FF4FA3] px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#1a1a1a]"
              >
                Explore Services ↗
              </button>

              <Link
                to="/contact"
                className="rounded-full border border-[#1a1a1a]/20 px-8 py-4 text-sm font-semibold transition hover:border-[#FF4FA3] hover:text-[#FF4FA3]"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="relative mx-auto flex h-[420px] w-full max-w-[550px] items-center justify-center sm:h-[530px]">

            <div className="absolute h-[330px] w-[330px] rounded-full border border-[#FF4FA3]/20 sm:h-[440px] sm:w-[440px]" />

            <div className="absolute h-[270px] w-[270px] rounded-full bg-[#FF4FA3]/10 blur-3xl sm:h-[350px] sm:w-[350px]" />

            <img
              src="/images/donut2.png"
              alt="Freshly glazed donut"
              className="relative z-10 w-[88%] max-w-[520px] drop-shadow-2xl transition duration-700 hover:rotate-12 hover:scale-105"
            />

            <div className="absolute left-0 top-10 z-20 rounded-2xl bg-white px-5 py-4 shadow-xl">
              <span className="text-[10px] font-bold tracking-[2px] text-[#FF4FA3]">
                OUR PROMISE
              </span>
              <p className="mt-1 text-sm font-semibold">
                Quality in every bite.
              </p>
            </div>

            <div className="absolute bottom-8 right-0 z-20 rounded-2xl bg-white px-5 py-4 shadow-xl">
              <p className="text-xs text-[#888]">Made for you</p>
              <p className="mt-1 text-lg font-bold">
                With love <span className="text-[#FF4FA3]">♡</span>
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" ref={serviceContainer} className="bg-[#111111] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[4px] text-[#FF4FA3]">
                Excellence in every bite
              </span>

              <h2 className="mt-5 text-5xl font-light sm:text-7xl">
                Our Premium
                <span className="block font-serif italic text-[#FF4FA3]">
                  Services.
                </span>
              </h2>
            </div>

            <p className="max-w-sm leading-7 text-white/50">
              We bring together creativity, quality and care
              to make your donut experience unforgettable.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="group relative min-h-[310px] overflow-hidden border border-white/10 bg-[#171717] p-8 transition duration-500 hover:-translate-y-2 hover:border-[#FF4FA3]/60 hover:bg-[#1d1d1d]"
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs tracking-[3px] text-white/30">
                    {service.number} / 06
                  </span>

                  <span className="text-4xl text-[#FF4FA3] transition duration-500 group-hover:scale-125">
                    {service.icon}
                  </span>
                </div>

                <div className="mt-16">
                  <h3 className="text-2xl font-light transition group-hover:text-[#FF4FA3]">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-white/45">
                    {service.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF4FA3] transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Custom Orders */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          <div className="relative">
            <img
              src="/images/about-img-3.webp"
              alt="Handcrafted donut preparation"
              className="h-[420px] w-full rounded-[30px] object-cover sm:h-[500px]"
            />

            <div className="absolute -bottom-6 -right-4 rounded-2xl bg-white px-6 py-5 shadow-xl sm:right-6">
              <p className="text-xs font-bold tracking-widest text-[#FF4FA3]">
                MADE WITH CARE
              </p>
              <p className="mt-1 text-lg font-semibold">
                Every detail matters.
              </p>
            </div>
          </div>

          <div className="md:pl-8">
            <span className="text-xs font-bold uppercase tracking-[4px] text-[#FF4FA3]">
              Something special?
            </span>

            <h2 className="mt-6 text-5xl leading-tight font-light sm:text-6xl">
              Your Occasion.
              <span className="block font-serif italic text-[#FF4FA3]">
                Our Creation.
              </span>
            </h2>

            <p className="mt-7 leading-8 text-[#777]">
              Planning a birthday, wedding or special event?
              Let us help you create a custom donut experience
              that your guests will remember.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-4 rounded-full bg-[#1a1a1a] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#FF4FA3]"
            >
              Discuss Your Order
              <span>↗</span>
            </Link>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[35px] bg-[#FF4FA3] px-8 py-20 text-center text-white">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/20" />

        

          <h2 className="relative mt-6 text-5xl font-light sm:text-7xl">
            Good things
            <span className="block font-serif italic">
              start with a donut.
            </span>
          </h2>

          <p className="relative mx-auto text-lg mt-6 max-w-sm leading-7 text-white/80">
            Have an idea or planning something special?
            We'd love to hear from you.
          </p>

          <Link
            to="/contact"
            className="relative mt-9 inline-block rounded-full bg-white px-9 py-4 text-sm font-semibold text-[#2D2D2D] transition hover:bg-[#2D2D2D] hover:text-white"
          >
            Contact Us ↗
          </Link>

        </div>
      </section>

    </main>
  );
}