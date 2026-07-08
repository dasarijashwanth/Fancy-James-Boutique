"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

function Confirmation() {
  const searchParams = useSearchParams();
  const order = searchParams.get("order") ?? undefined;

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
      <CheckCircle2 className="size-14 text-success" strokeWidth={1.2} />
      <h1 className="font-heading mt-6 text-3xl sm:text-4xl">Thank You for Your Order</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {order ? (
          <>Order <span className="text-foreground">#{order}</span> has been confirmed.</>
        ) : (
          "Your order has been confirmed."
        )}{" "}
        A confirmation email and SMS have been sent with your order details.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button
          render={<Link href="/account?tab=orders" />}
          className="font-button h-12 rounded-none bg-luxury-black px-8 text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
        >
          View Order Status
        </Button>
        <Button
          variant="outline"
          render={<Link href="/shop" />}
          className="font-button h-12 rounded-none border-luxury-black px-8 text-xs uppercase tracking-luxury hover:bg-luxury-black hover:text-ivory"
        >
          Continue Shopping
        </Button>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense>
      <Confirmation />
    </Suspense>
  );
}
