
import { useContext, useState } from "react";
import { Link } from "react-router";
import { AllContext } from "./Context";

export default function Checkout() {

  const { cart, toast } = useContext(AllContext);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "Karachi"
  });

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const delivery = cart.length > 0 ? 99 : 0;
  const total = subtotal + delivery;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) return;

    console.log("Order Details:", {
      customer: form,
      products: cart,
      subtotal,
      delivery,
      total
    });

    alert("Order details submitted!");
  };

  return (
    <main className="min-h-screen bg-[#FFF0F6] px-5 py-28 md:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-12 mt-10">
          <span className="text-xs font-semibold uppercase tracking-[4px] text-[#FF4FA3]">
            Almost There
          </span>

          <h1 className="mt-4 text-5xl font-light text-[#2D2D2D] sm:text-7xl">
            Check{" "}
            <span className="font-serif italic text-[#FF4FA3]">
              Out.
            </span>
          </h1>
        </div>

        {cart.length === 0 ? (

          <div className="rounded-[30px] bg-white p-12 text-center">
            <h2 className="text-3xl font-medium text-[#2D2D2D]">
              Your cart is empty!
            </h2>

            <p className="mt-3 text-[#888]">
              Add some delicious donuts before checkout.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-block rounded-full bg-[#FF4FA3] px-8 py-4 text-white transition hover:bg-[#E60073]"
            >
              Explore Donuts →
            </Link>
          </div>

        ) : (

          <div className="grid gap-10 lg:grid-cols-[1fr_400px]">

            {/* Customer Details */}
            <section className="rounded-[28px] bg-white p-7 sm:p-10">

              <h2 className="text-2xl font-medium text-[#2D2D2D]">
                Delivery Details
              </h2>

              <p className="mt-2 text-sm text-[#999]">
                Where should we deliver your order?
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-6">

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#444]">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-xl border border-[#eee] bg-[#FFF8FB] px-5 py-4 outline-none transition focus:border-[#FF4FA3]"
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#444]">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="w-full rounded-xl border border-[#eee] bg-[#FFF8FB] px-5 py-4 outline-none transition focus:border-[#FF4FA3]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#444]">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="03XXXXXXXXX"
                      required
                      className="w-full rounded-xl border border-[#eee] bg-[#FFF8FB] px-5 py-4 outline-none transition focus:border-[#FF4FA3]"
                    />
                  </div>

                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#444]">
                    Delivery Address
                  </label>

                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Enter your complete address"
                    rows="4"
                    required
                    className="w-full resize-none rounded-xl border border-[#eee] bg-[#FFF8FB] px-5 py-4 outline-none transition focus:border-[#FF4FA3]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#444]">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-[#eee] bg-[#FFF8FB] px-5 py-4 outline-none transition focus:border-[#FF4FA3]"
                  />
                </div>

                {/* Payment */}
                <div className="rounded-2xl bg-[#FFF0F6] p-5">

                  <h3 className="font-semibold text-[#2D2D2D]">
                    Payment Method
                  </h3>

                  <div className="mt-4 flex items-center gap-3">
                    <input
                      type="radio"
                      checked
                      readOnly
                      className="accent-[#FF4FA3]"
                    />

                    <span className="text-sm text-[#555]">
                      Cash on Delivery
                    </span>
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#FF4FA3] py-5 font-semibold text-white transition hover:bg-[#E60073] active:scale-[0.98]"
                >
                  Place Order
                </button>

              </form>

            </section>

            {/* Order Summary */}
            <aside className="h-fit rounded-[28px] bg-white p-7 sm:p-9 lg:sticky lg:top-28">

              <h2 className="text-2xl font-medium text-[#2D2D2D]">
                Your Order
              </h2>

              <p className="mt-2 text-sm text-[#999]">
                {cart.length} different products
              </p>

              {/* Products */}
              <div className="mt-7 space-y-5">

                {cart.map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center gap-4 border-b border-[#f3e8ed] pb-5"
                  >

                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0F6]">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 object-contain"
                      />

                    </div>

                    <div className="min-w-0 flex-1">

                      <h3 className="truncate font-medium text-[#2D2D2D]">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs text-[#999]">
                        Qty: {item.quantity}
                      </p>

                      <p className="mt-2 font-semibold text-[#FF4FA3]">
                        Rs. {(item.price * item.quantity).toLocaleString()}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

              {/* Price Details */}
              <div className="mt-7 space-y-5 text-sm">

                <div className="flex justify-between text-[#777]">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-[#777]">
                  <span>Delivery</span>
                  <span>Rs. {delivery.toLocaleString()}</span>
                </div>

                <div className="border-t border-[#eee] pt-5">

                  <div className="flex justify-between text-lg font-semibold text-[#2D2D2D]">

                    <span>Total</span>

                    <span className="text-[#FF4FA3]">
                      Rs. {total.toLocaleString()}
                    </span>

                  </div>

                </div>

              </div>

              <Link
                to="/cart"
                className="mt-8 block text-center text-sm font-semibold text-[#FF4FA3] transition hover:text-[#E60073]"
              >
                ← Back to Shopping Bag
              </Link>

            </aside>

          </div>

        )}

      </div>

    </main>
  );
}
