"use client";

import Image from "next/image";
import { Plus, Minus, Trash2 } from "lucide-react";

import type { CartItem as CartItemType } from "../../context/cart-context";
import { useCart } from "../../context/cart-context";

type CartItemProps = {
  item: CartItemType;
};

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex flex-col gap-5 border-b border-gray-200 py-6 sm:flex-row sm:items-center">
      {/* Product Image */}
      <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-gray-50">
        <Image
          src="/product.png"
          alt={item.name}
          fill
          sizes="112px"
          className="object-contain p-2"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-semibold text-gray-800">{item.name}</h3>

          <p className="mt-2 text-sm text-gray-500">${item.price.toFixed(2)}</p>
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-4">
          <div className="flex items-center overflow-hidden rounded-md border border-primary">
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity === 1}
              aria-label="Decrease quantity"
              className="px-3 py-2 text-primary transition hover:bg-gray-100 disabled:opacity-40"
            >
              <Minus size={14} />
            </button>

            <span className="min-w-10 border-x border-primary px-3 py-2 text-center text-sm">
              {item.quantity}
            </span>

            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Increase quantity"
              className="px-3 py-2 text-primary transition hover:bg-gray-100"
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Item Total */}
          <p className="min-w-20 font-semibold text-gray-800">
            ${(item.price * item.quantity).toFixed(2)}
          </p>

          {/* Remove */}
          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
            aria-label={`Remove ${item.name} from cart`}
            className="rounded-md p-2 text-red-500 transition hover:bg-red-50"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
