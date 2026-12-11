"use client";

import { useState } from "react";
import { Share2, Plus, Minus } from "lucide-react";

import type { Product } from "../../types/product";
import { useCart } from "../../context/cart-context";

type ProductActionsProps = {
  product: Product;
};

export default function ProductActions({ product }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const [shareMessage, setShareMessage] = useState("");
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);

    setTimeout(() => setAdded(false), 2000);
  };
  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name}!`,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setShareMessage("Link copied!");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      try {
        await navigator.clipboard.writeText(url);
        setShareMessage("Link copied!");
      } catch {
        setShareMessage("Unable to share this link.");
      }
    }
  };

  return (
    <div className="mt-6 flex flex-col gap-6">
      {/* Quantity Selector */}
      <div className="flex items-center gap-4">
        <div className="flex items-center overflow-hidden rounded-md border border-primary">
          <button
            type="button"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            disabled={quantity === 1}
            aria-label="Decrease quantity"
            className="px-3 py-2 text-primary transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus size={14} />
          </button>

          <span
            className="min-w-10 border-x border-primary px-3 py-2 text-center text-sm"
            aria-live="polite"
          >
            {quantity}
          </span>

          <button
            type="button"
            onClick={() => setQuantity((current) => current + 1)}
            aria-label="Increase quantity"
            className="px-3 py-2 text-primary transition hover:bg-gray-100"
          >
            <Plus size={14} />
          </button>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={added}
          className="rounded-md bg-primary px-8 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-default disabled:opacity-70"
        >
          {added ? "Added to Cart!" : "Add to Cart"}
        </button>
      </div>

      {/* Share */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-gray-700">Share this:</span>

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share product"
          title="Share product"
          className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-primary"
        >
          <Share2 size={18} />
        </button>

        {shareMessage && (
          <span role="status" className="text-xs text-gray-500">
            {shareMessage}
          </span>
        )}
      </div>
    </div>
  );
}
