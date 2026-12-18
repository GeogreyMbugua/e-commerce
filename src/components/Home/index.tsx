import React from "react";
import PromoStrip from "@/components/Store/PromoStrip";
import CategoryScroller from "@/components/Store/CategoryScroller";
import NewArrival from "./NewArrivals";
import Featured from "./BestSeller";
import BrandStory from "@/components/Store/BrandStory";
import TrustServices from "@/components/Store/TrustServices";
import Testimonials from "./Testimonials";
import Newsletter from "../Common/Newsletter";

const Home = () => {
  return (
    <main className="flex flex-col overflow-hidden pb-[clamp(1rem,3vw,2rem)]">
      <div className="store-rail order-1 lg:order-2">
        <CategoryScroller />
      </div>

      <div className="order-2 lg:order-1">
        <PromoStrip />
      </div>

      <div className="store-band store-band--warm order-3 mt-[clamp(0.5rem,2vw,1rem)]">
        <NewArrival />
      </div>

      <div className="store-band store-band--ink order-4">
        <Featured />
      </div>

      <div className="order-5">
        <BrandStory />
      </div>
      <div className="order-6">
        <TrustServices />
      </div>

      <div className="store-band store-band--warm order-7 pt-[clamp(2.5rem,7vw,3.5rem)]">
        <Testimonials />
      </div>

      <div className="order-8 pb-2 pt-[clamp(1rem,3vw,1.5rem)]">
        <Newsletter />
      </div>
    </main>
  );
};

export default Home;
