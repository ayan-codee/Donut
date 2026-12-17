import React from 'react'
import { Link } from 'react-router'
 const products = [
  {
    id: 1,
    name: "Dark Chocolate",
    category: "Chocolate",
    price: 249,
    image: "/images/donut5-removebg-preview.png",
    color: "bg-[#F4E5DD]",
    tag: "BEST SELLER",
  },
  {
    id: 2,
    name: "Blueberry Bliss",
    category: "Fruity",
    price: 279,
    image: "/images/donut2.png",
    color: "bg-[#E9E5FA]",
    tag: "POPULAR",
  },
  {
    id: 3,
    name: "Bubble Gum",
    category: "Special",
    price: 259,
    image: "/images/donut4.png",
    color: "bg-[#FCE2E7]",
    tag: "NEW",
  },
  {
    id: 4,
    name: "Pistachio Dream",
    category: "Special",
    price: 299,
    image: "/images/donut3.png",
    color: "bg-[#E6F0E2]",
    tag: "CHEF'S PICK",
  },
];

const PopularProduct = () => {
  return (
      <section id="products" className="py-20 mt-10">

          <div className="mb-16 text-center">
            <h2 className="text-4xl font-light md:text-7xl">
              Our Most Popular
              <br />
              <span className="italic text-[#FF4FA3]">happiness</span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-10">
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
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
                  type="button"
                  onClick={() => addToCart(product)}
                  className="mt-5 w-full rounded-full border border-[#2D2D2D]/15 py-3 text-sm font-semibold transition hover:border-[#FF4FA3] hover:bg-[#FF4FA3] hover:text-white"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
          </div>
        </section>
  )
}

export default PopularProduct