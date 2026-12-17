import { Link } from "react-router";

function Footer() {
  return (
      <footer className="bg-[#000000] px-6 pt-16 pb-8 text-white">
  <div className="mx-auto max-w-7xl">

    <div className="flex flex-col justify-between gap-10  pb-12 md:flex-row">

     <h2 className="mt-10 md:text-center text-[17vw] font-black leading-none tracking-tighter sm:text-[150px]">
      DONUT<span className="text-[#FF4FA3]">.</span>
    </h2>

<div className="flex gap-15">

      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#FF4FA3]">
          Follow us
        </h3>

        <div className="flex flex-col gap-3 text-white/70">
          <Link to="https://www.instagram.com/" className="transition hover:text-[#FF4FA3]">Instagram ↗</Link>
          <Link to="https://www.facebook.com/" className="transition hover:text-[#FF4FA3]">Facebook ↗</Link>
          <Link to="https://www.tiktok.com/" className="transition hover:text-[#FF4FA3]">TikTok ↗</Link>
          <Link to="https://www.pinterest.com/" className="transition hover:text-[#FF4FA3]">Pinterest ↗</Link>
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#FF4FA3]">
          Get in touch
        </h3>
        <p className="text-white/70">hello@donut.com</p>
        <p className="mt-2 text-white/70">Karachi, Pakistan</p>
      </div>
      </div>


    </div>

   

    <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/20 pt-6 text-sm text-white/50 sm:flex-row">
      <p>© 2026 Donut. All rights reserved.</p>
      <p>Made with ♥ for donut lovers.</p>
    </div>

  </div>
</footer>

  )
}

export default Footer
