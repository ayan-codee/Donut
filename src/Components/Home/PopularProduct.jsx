import React, { useContext } from 'react'
import { Link } from 'react-router'
import { AllContext } from '../Context';



const PopularProduct = () => {
  const { addToCart, Products, toast} = useContext(AllContext); 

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
            {Products.map((product) => (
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
          </div>
          
         <div className={`${toast?.type=="error" ? "bg-red-500" : "bg-green-700"} min-w-30 transition-all  duration-300 ease-out flex items-center justify-center p-5 px-7 rounded-full fixed z-100 bottom-8 right-8
          ${toast?.open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-100"}`}>
            <h2 className='text-xl  text-white'>{toast?.msg}</h2>
          </div>
          
        </section>
  )
}

export default PopularProduct