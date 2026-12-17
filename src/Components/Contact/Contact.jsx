
import { useState } from "react";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    inquiry: "Place an Order",
    date: "",
    guests: "",
    quantity: "",
    preference: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setForm({
        name: "",
        email: "",
        phone: "",
        inquiry: "Place an Order",
        date: "",
        guests: "",
        quantity: "",
        preference: "",
        message: "",
      });
    }, 3000);
  };

  const inputStyle =
    "w-full bg-white border border-[#e8dce2] rounded-xl px-4 py-3.5 text-[#2D2D2D] outline-none transition focus:border-[#FF4FA3] focus:ring-2 focus:ring-[#FF4FA3]/10 placeholder:text-[#aaa]";

  const labelStyle =
    "block text-sm font-medium text-[#2D2D2D] mb-2";

  return (
    <main className="bg-[#FFF0F6] min-h-screen px-5 py-28 md:px-10">

      <div className="max-w-7xl mx-auto">
<style>
     {` @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
     `}
</style>
    
        {/* Contact Container */}
        <div className="grid lg:grid-cols-2 bg-white rounded-[30px] overflow-hidden shadow-[0_20px_70px_rgba(80,30,50,0.08)]">

          {/* Left Side */}
          <div className="bg-[#FFB6D5] relative flex flex-col justify-between p-8 md:p-12 min-h-[400px] ">
  <h2 className="text-3xl md:text-4xl text-[#2D2D2D] my-10 md:my-5 leading-[1.1]">
                Every event
                <br />
                deserves a little
                <br />
                <span className="italic text-[#FF4FA3]">
                   sweetness.
                </span>
              </h2>
            <img
              src="/images/donut2.png"
              alt="Fresh pink donut"
              className=" w-[100%] object-cover animate-[float_4s_ease-in-out_infinite]"
            />
           

            <div className="relative z-10 flex justify-between items-end text-sm text-[#65334B]">
              <div>
                <p className="font-semibold text-[#2D2D2D]">DONUT Store.</p>
                <p>Made for sweet moments.</p>
              </div>

              <span>Est. 2024</span>
            </div>

          </div>

          {/* Right Side Form */}
          <div className="p-7 md:p-12">

            <div className="mb-9">
              <h2 className="text-3xl text-[#2D2D2D]">
                Send us a message
              </h2>

              <p className="text-[#888] text-sm mt-2">
                Fill in the details below and let's get started.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name & Email */}
              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className={labelStyle}>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputStyle}
                    required
                  />
                </div>

              </div>

              {/* Phone */}
              <div>
                <label className={labelStyle}>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+92 300 1234567"
                  className={inputStyle}
                  required
                />
              </div>

              {/* Inquiry Type */}
              <div>
                <label className={labelStyle}>What are you planning? *</label>

                <select
                  name="inquiry"
                  value={form.inquiry}
                  onChange={handleChange}
                  className={inputStyle}
                  required
                >
                  <option>Place an Order</option>
                  <option>General Inquiry</option>
                  <option>Birthday Party</option>
                  <option>Wedding</option>
                  <option>Corporate Event</option>
                  <option>Private Party</option>
                  <option>Catering</option>
                  <option>Other Event</option>
                </select>
              </div>

              {/* Event Details */}
              {form.inquiry !== "General Inquiry" && (
                <div className="grid sm:grid-cols-2 gap-5">

                  <div>
                    <label className={labelStyle}>
                      {form.inquiry === "Place an Order"
                        ? "Required Date"
                        : "Event Date"}
                    </label>

                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {form.inquiry === "Place an Order"
                        ? "Donut Quantity"
                        : "Expected Guests"}
                    </label>

                    <input
                      type="number"
                      name={form.inquiry === "Place an Order" ? "quantity" : "guests"}
                      value={form.inquiry === "Place an Order" ? form.quantity : form.guests}
                      onChange={handleChange}
                      min="1"
                      placeholder="e.g. 50"
                      className={inputStyle}
                    />
                  </div>

                </div>
              )}

              {/* Donut Preference */}
              <div>
                <label className={labelStyle}>
                  Donut Preference
                </label>

                <select
                  name="preference"
                  value={form.preference}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Choose your preference</option>
                  <option>Chocolate Donuts</option>
                  <option>Strawberry Donuts</option>
                  <option>Classic Glazed</option>
                  <option>Assorted Donut Box</option>
                  <option>Custom Designed Donuts</option>
                  <option>Not Sure Yet</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className={labelStyle}>
                  Tell us more *
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Share your ideas, event details or special requests..."
                  className={`${inputStyle} resize-none`}
                  required
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitted}
                className="w-full bg-[#FF4FA3] hover:bg-[#e83b8d] disabled:bg-green-600 text-white py-4 rounded-xl font-semibold transition duration-300 hover:-translate-y-1 shadow-lg shadow-pink-200"
              >
                {submitted ? "Message Sent Successfully ✓" : "Send Inquiry →"}
              </button>

              <p className="text-xs text-center text-[#999]">
                We'll get back to you as soon as possible.
              </p>

            </form>
          </div>

        </div>
      </div>
    </main>
  );
}
