
import { useState } from "react";
import Hero from "./Hero";
import PopularProduct from "./PopularProduct";
import WhyChooseUs from "./WhyChooseUs";
import CTA from "./CTA";

export default function Home() {


 

  return (
    <div className="min-h-screen bg-[#FFF0F6] text-[#2D2D2D]">


      <main className="mx-auto max-w-7xl px-5 overflow-hidden ">
        <Hero/>
      <PopularProduct/>
      <WhyChooseUs/>
      <CTA/>

      </main>


      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>

    </div>
  );
}
