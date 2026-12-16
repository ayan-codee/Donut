
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Dark Chocolate",
    category: "Chocolate",
    price: 249,
    image: "/assets/images/donut5-removebg-preview.png",
    color: "bg-[#F4E5DD]",
    tag: "BEST SELLER",
  },
  {
    id: 2,
    name: "Blueberry Bliss",
    category: "Fruity",
    price: 279,
    image: "/assets/images/donut2.png",
    color: "bg-[#E9E5FA]",
    tag: "POPULAR",
  },
  {
    id: 3,
    name: "Bubble Gum",
    category: "Special",
    price: 259,
    image: "/assets/images/donut4.png",
    color: "bg-[#FCE2E7]",
    tag: "NEW",
  },
  {
    id: 4,
    name: "Pistachio Dream",
    category: "Special",
    price: 299,
    image: "/assets/images/donut3.png",
    color: "bg-[#E6F0E2]",
    tag: "CHEF'S PICK",
  },
];

const categories = ["All", "Chocolate", "Fruity", "Special"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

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

            <h1 className="mt-8 text-6xl leading-[1.05] font-light tracking-tight sm:text-7xl lg:text-[82px]">
              Taste That
              <br />
              Defines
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
              <a
                href="#products"
                className="rounded-full bg-[#FF4FA3] px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#2D2D2D]"
              >
                Explore Collection ↗
              </a>

              <a
                href="/about"
                className="rounded-full border border-[#2D2D2D]/20 px-8 py-4 text-sm font-semibold transition hover:border-[#FF4FA3] hover:text-[#FF4FA3]"
              >
                Our Story
              </a>
            </div>

            <div className="mt-14 flex gap-10 border-t border-[#2D2D2D]/10 pt-7">
              <div>
                <h3 className="text-2xl font-semibold">Fresh</h3>
                <p className="mt-1 text-xs text-[#888]">Every single day</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold">100%</h3>
                <p className="mt-1 text-xs text-[#888]">Made with love</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold">4+</h3>
                <p className="mt-1 text-xs text-[#888]">Unique flavors</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto flex h-[420px] w-full max-w-[550px] items-center justify-center sm:h-[550px]">

            <div className="absolute h-[330px] w-[330px] rounded-full border border-[#FF4FA3]/20 sm:h-[440px] sm:w-[440px]" />

            <div className="absolute h-[260px] w-[260px] rounded-full bg-[#FF4FA3]/10 blur-3xl sm:h-[350px] sm:w-[350px]" />

            <img
              src="/assets/images/donut2.png"
              alt="Featured donut"
              className="relative z-10 w-[75%] max-w-[400px] drop-shadow-2xl transition duration-700 hover:rotate-12 hover:scale-105"
            />

            <div className="absolute left-0 top-12 z-20 rounded-2xl bg-white px-5 py-4 shadow-xl sm:left-2">
              <p className="text-[10px] font-bold tracking-[2px] text-[#FF4FA3]">
                OUR SPECIALITY
              </p>
              <p className="mt-1 text-sm font-semibold">
                Freshly Glazed.
              </p>
            </div>

            <div className="absolute bottom-10 right-0 z-20 rounded-2xl bg-white px-5 py-4 shadow-xl sm:right-2">
              <p className="text-xs text-[#888]">A little happiness</p>
              <p className="mt-1 text-lg font-bold">
                In every bite <span className="text-[#FF4FA3]">♡</span>
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-white px-6 py-24">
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

            <div className="rounded-full bg-[#FFF0F6] px-5 py-3 text-sm font-semibold">
              <span className="text-[#FF4FA3]">{cart.length}</span> Items in cart
            </div>
          </div>

          {/* Filters */}
          <div className="mt-12 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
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
                    onClick={() => addToCart(product)}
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
                  onClick={() => addToCart(product)}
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

   
    </main>
  );
}
