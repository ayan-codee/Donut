
import { useContext, useRef, useState } from "react";
import { Link } from "react-router";
import { AllContext } from "../Context";

const categories = ["All", "Chocolate", "Fruity", "Special"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");

  const {addToCart, Products, toast, showToast} = useContext(AllContext);

  const filteredProducts =
    activeCategory === "All"
      ? Products
      : Products.filter(
          (product) => product.category === activeCategory
        );

        const prodContainer = useRef(null)
       function scrollToProd(){
        prodContainer.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",     
    });
        }

  return (
    <main className="overflow-hidden bg-[#FFF0F6] text-[#2D2D2D]">

      {/* Hero */}
      <section className="relative px-6 pb-24 pt-32 sm:pt-40">
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#FF4FA3]/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div className="z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF4FA3]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#FF4FA3]">
              <span className="h-2 w-2 rounded-full bg-[#FF4FA3]" />
              Made fresh, made happy
            </span>

            <h1 className="mt-8 text-5xl leading-[1.05] font-light tracking-tight sm:text-7xl lg:text-[82px]">
              Taste That says
              
              <br />
              <span className="font-serif italic text-[#FF4FA3]">
                Who We Are.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#777]">
              Every donut has a story. Discover our freshly crafted
              collection, made with quality ingredients, creative
              flavors and a little extra love.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={()=>scrollToProd()}
                className="rounded-full bg-[#FF4FA3] px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#2D2D2D]"
              >
                Explore Collection ↗
              </button>

              <Link
                to="/about"
                className="rounded-full border border-[#2D2D2D]/20 px-8 py-4 text-sm font-semibold transition hover:border-[#FF4FA3] hover:text-[#FF4FA3]"
              >
                Our Story
              </Link>
            </div>

        
          </div>

          <div className="relative mx-auto flex h-[420px] w-full max-w-[550px] items-center justify-center sm:h-[550px]">

            <div className="absolute h-[330px] w-[330px] rounded-full border border-[#FF4FA3]/20 sm:h-[440px] sm:w-[440px]" />

            <div className="absolute h-[260px] w-[260px] rounded-full bg-[#FF4FA3]/10 blur-3xl sm:h-[350px] sm:w-[350px]" />

            <img
              src="/images/servic.png"
              alt="Featured donut"
              className="relative z-10 h-[420px] w-full rounded-[35px] object-cover sm:h-[550px]"
            />



          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" ref={prodContainer} className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[4px] text-[#FF4FA3]">
                Made to make you smile
              </span>

              <h2 className="mt-5 text-5xl font-light sm:text-6xl">
                Our Sweet
                <span className="font-serif italic text-[#FF4FA3]">
                  {" "}Collection.
                </span>
              </h2>

              <p className="mt-4 text-[#888]">
                Find your new favorite in our delicious collection.
              </p>
            </div>

          </div>

          {/* Filters */}
          <div className="mt-12 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-6 py-3 text-sm font-medium transition ${
                  activeCategory === category
                    ? "border-[#FF4FA3] bg-[#FF4FA3] text-white"
                    : "border-gray-200 bg-white text-[#777] hover:border-[#FF4FA3] hover:text-[#FF4FA3]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Cards */}
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group"
              >
                <div
                  className={`relative flex h-[290px] items-center justify-center overflow-hidden rounded-[25px] ${product.color}`}
                >
                  <span className="absolute left-5 top-5 z-10 rounded-full bg-white/80 px-3 py-2 text-[9px] font-bold tracking-[2px]">
                    {product.tag}
                  </span>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-[78%] object-contain transition duration-500 group-hover:scale-110 group-hover:-rotate-6"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product)
                      showToast()
                    }}
                    aria-label={`Add ${product.name} to cart`}
                    className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-lg transition hover:bg-[#FF4FA3] hover:text-white"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 px-1 pt-5">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#999]">
                      {product.category}
                    </p>
                  </div>

                  <span className="font-bold text-[#FF4FA3]">
                    Rs. {product.price}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>{ 
                    addToCart(product)
                    }}
                  className="mt-5 w-full rounded-full border border-[#2D2D2D]/15 py-3 text-sm font-semibold transition hover:border-[#FF4FA3] hover:bg-[#FF4FA3] hover:text-white"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="py-16 text-center text-[#888]">
              No products found.
            </p>
          )}

        </div>
      </section>
       <div className={`${toast?.type=="error" ? "bg-red-500" : "bg-green-700"} min-w-30 transition-all  duration-300 ease-out flex items-center justify-center p-5 px-7 rounded-full fixed z-100 bottom-8 right-8
          ${toast?.open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-100"}`}>
            <h2 className='text-xl  text-white'>{toast?.msg}</h2>
          </div>
    </main>
  );
}
