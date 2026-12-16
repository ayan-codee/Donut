import React from 'react'
 const products = [
    {
      name: "Chocolate",
      color: "#510202",
      image: "/images/donut5-removebg-preview.png",
    },
    {
      name: "Blue Berry",
      color: "purple",
      image: "/images/donut2.png",
    },
    {
      name: "Bubble Gum",
      color: "#ac1919",
      image: "/images/donut4.png",
    },
    {
      name: "Pista Green",
      color: "#1f6d1f",
      image: "/images/donut3.png",
    },
  ];

const PopularProduct = () => {
  return (
      <section id="products" className="py-20">

          <div className="mb-16 text-center">
            <h2 className="text-5xl font-light md:text-7xl">
              Our Most Popular
              <br />
              <span className="italic text-[#FF4FA3]">happiness</span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-10">
            {products.map((product) => (
              <div
                key={product.name}
                className="group flex h-[450px] w-[270px] flex-col items-center justify-center overflow-hidden rounded-[150px] text-white transition duration-500 hover:scale-105 hover:shadow-2xl"
                style={{ backgroundColor: product.color }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full transition duration-500 group-hover:rotate-6 group-hover:scale-110"
                />

                <h2 className="mt-8 text-4xl font-semibold capitalize">
                  {product.name}
                  <br />
                  <span className="italic text-white/70">donut...</span>
                </h2>

                <button className="mt-6 rounded-full bg-white px-6 py-3 font-semibold text-[#2D2D2D] transition hover:bg-pink-100">
                  View More
                </button>
              </div>
            ))}
          </div>
        </section>
  )
}

export default PopularProduct