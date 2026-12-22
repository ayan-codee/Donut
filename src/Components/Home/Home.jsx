
import { useContext, useState } from "react";
import Hero from "./Hero";
import PopularProduct from "./PopularProduct";
import WhyChooseUs from "./WhyChooseUs";
import CTA from "./CTA";
import { AllContext } from "../Context";

export default function Home() {

 

  return (
    <div className="min-h-screen bg-[#FFF0F6] text-[#2D2D2D]">
      <main className="mx-auto max-w-7xl px-5 overflow-hidden ">
          <Hero/>
        <PopularProduct/>
        <WhyChooseUs/>
        <CTA/>
      </main>
    </div>
  );
}
