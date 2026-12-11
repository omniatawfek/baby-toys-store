"use client";
import Link from "next/link";
import { useCart } from "../../context/cart-context";
import { Trash2 } from "lucide-react";
import CartItem from "./cart-item";
import OrderSummary from "./order-summary";

export default function CartContent() {
  const { items, clearCart } = useCart();

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-8 py-12">
      <h1 className="mb-8 text-3xl font-bold text-primary">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            Your cart is empty
          </h2>

          <p className="text-gray-500">
            Looks like you haven&apos;t added any toys yet.
          </p>

          <Link
            href="/products"
            className="rounded-md bg-primary px-8 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_350px]">
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={clearCart}
              className="flex items-center gap-2 text-sm font-medium text-red-500 transition hover:text-red-700"
            >
              <Trash2 size={16} />
              Clear Cart
            </button>
          </div>
          <div>
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div>
            <OrderSummary />
          </div>
        </div>
      )}
    </main>
  );
}
