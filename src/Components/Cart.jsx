
import { useContext } from "react";
import { Link } from "react-router";
import { AllContext } from "./Context";

export default function Cart() {
  const { cart, increaseCart, decreaseCart, clearCart, removeItem, toast } = useContext(AllContext);

  const total = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const delivery = 99;

  return (
    <main className="min-h-screen my-10 bg-[#FFF0F6] px-5 py-28 md:px-10">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14">
          <span className="text-xs font-semibold uppercase tracking-[4px] text-[#FF4FA3]">
            Your Selection
          </span>

          <h1 className="mt-4 text-5xl font-light text-[#2D2D2D] sm:text-7xl">
            Shopping{" "}
            <span className="font-serif italic text-[#FF4FA3]">
              Bag.
            </span>
          </h1>

        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">

          {/* Cart Items */}
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-[#e9dce2] pb-5">
              <h2 className="text-xl font-medium text-[#2D2D2D]">
                Your Items <span className="text-[#999]">({cart.length})</span>
              </h2>

              <button className="text-sm text-[#FF4FA3] hover:text-[#E60073]"
                onClick={() => {
                  cart.length > 0 && clearCart()
                }}
              >
                Remove All
              </button>
            </div>

            <div className="space-y-5 ">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-[25px] bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex h-32 w-full items-center justify-center rounded-2xl bg-[#FFF0F6] sm:w-36">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-28 w-28 object-contain"
                    />
                  </div>

                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-widest text-[#FF4FA3]">
                      {item.category}
                    </p>

                    <h3 className="mt-2 text-xl font-medium text-[#2D2D2D]">
                      {item.name}
                    </h3>

                    <p className="mt-2 font-semibold text-[#2D2D2D]">
                      Rs. {item.price * item.quantity}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:flex-col sm:items-end sm:gap-7">
                    <div className="flex items-center gap-4 rounded-full border border-[#eee] px-4 py-2">
                      <button className="text-[#777]"
                        onClick={() => decreaseCart(item.id)}
                      >−</button>
                      <span className="text-sm">{item.quantity}</span>
                      <button className="text-[#777]"
                        onClick={() => increaseCart(item.id)}
                      >+</button>
                    </div>

                    <button className="text-sm text-[#999] transition hover:text-red-500"
                      onClick={() => {
                        removeItem(item.id)
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/products"
              className="mt-8 inline-block text-sm font-semibold text-[#FF4FA3] transition hover:text-[#E60073]"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-[28px] bg-white p-7 sm:p-9 lg:sticky lg:top-28">

            <h2 className="text-2xl font-medium text-[#2D2D2D]">
              Order Summary
            </h2>

            <div className="mt-8 space-y-5 text-sm">
              <div className="flex justify-between text-[#777]">
                <span>Subtotal</span>
                <span>Rs. {total}</span>
              </div>

              <div className="flex justify-between text-[#777]">
                <span>Delivery</span>
                <span>Rs. {delivery}</span>
              </div>

              <div className="border-t border-[#eee] pt-5">
                <div className="flex justify-between text-lg font-semibold text-[#2D2D2D]">
                  <span>Total</span>
                  <span className="text-[#FF4FA3]">Rs. {total > 0 ? total + delivery : 0}</span>
                </div>
              </div>
            </div>
            <Link to="/checkout">
              <button className="mt-8 w-full rounded-full bg-[#FF4FA3] py-4 font-semibold text-white transition hover:bg-[#E60073]">
                Proceed to Checkout →
              </button>
            </Link>


          </aside>

        </div>
      </div>

      <div className={`${toast?.type == "error" ? "bg-red-500" : "bg-green-700"} min-w-30 transition-all  duration-300 ease-out flex items-center justify-center p-5 px-7 rounded-full fixed z-100 bottom-8 left-8
          ${toast?.open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-100"}`}>
        <h2 className='text-xl  text-white'>{toast?.msg}</h2>
      </div>
    </main>
  );
}
