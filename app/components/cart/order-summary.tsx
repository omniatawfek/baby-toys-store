"use client";

import { useCart } from "../../context/cart-context";

export default function OrderSummary() {
  const { items } = useCart();

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  return (
    <aside className="h-fit rounded-lg border border-gray-200 p-6">
      <h2 className="mb-6 text-xl font-bold text-gray-800">Order Summary</h2>

      <div className="space-y-4 border-b border-gray-200 pb-5">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-sm text-gray-600">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
        </div>
      </div>

      <div className="flex justify-between py-5 text-lg font-bold text-gray-800">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <button
        type="button"
        disabled={items.length === 0}
        className="w-full rounded-md bg-primary px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Proceed to Checkout
      </button>

      <p className="mt-4 text-center text-xs text-gray-500">
        Shipping and taxes may be calculated at checkout.
      </p>
    </aside>
  );
}
