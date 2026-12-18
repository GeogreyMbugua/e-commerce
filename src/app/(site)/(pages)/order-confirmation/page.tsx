import React, { Suspense } from "react";
import OrderConfirmationView from "@/components/Order/OrderConfirmationView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Confirmation | AudioVintage",
  description: "Your AudioVintage order confirmation.",
};

const OrderConfirmationPage = () => {
  return (
    <main>
      <Suspense
        fallback={
          <div className="px-4 py-20 text-center text-sm text-brand-ink/70">
            Loading order confirmation…
          </div>
        }
      >
        <OrderConfirmationView />
      </Suspense>
    </main>
  );
};

export default OrderConfirmationPage;
