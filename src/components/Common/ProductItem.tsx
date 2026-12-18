"use client";

import React, { useState } from "react";
import Image from "@/components/Common/BrandedImage";
import { Product } from "@/types/product";
import { addProductToCart } from "@/lib/cart-service";
import { addItemToWishlist } from "@/redux/features/wishlist-slice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import Link from "next/link";
import { getProductPreviewAlt, getProductPreviewUrl } from "@/lib/product-images";
import { productHref } from "@/lib/routes";
import {
  formatProductPrice,
} from "@/lib/product-display";

type ProductItemProps = {
  item: Product;
  compact?: boolean;
  priority?: boolean;
};

const ProductItem = ({ item, compact = false, priority = false }: ProductItemProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const detailHref = productHref(item.slug);
  const previewImage = getProductPreviewUrl(item);
  const previewAlt = getProductPreviewAlt(item);
  const categoryTitle = item.categoryName ?? null;
  const hasDiscount = item.price > item.discountedPrice;
  const soldOut = item.isAvailable === false;

  const handleAddToCart = async () => {
    if (!item.slug || soldOut || adding) {
      return;
    }

    setAdding(true);
    try {
      await addProductToCart(dispatch, { slug: item.slug, quantity: 1 });
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1600);
    } finally {
      setAdding(false);
    }
  };

  const handleWishlist = () => {
    dispatch(
      addItemToWishlist({
        ...item,
        status: "available",
        quantity: 1,
      })
    );
    setWishlisted(true);
    window.setTimeout(() => setWishlisted(false), 1600);
  };

  const aspectRatio = compact ? "aspect-square" : "aspect-[4/5]";

  return (
    <article className="group relative flex h-full flex-col">
      {/* Image Container - Consistent Aspect Ratio */}
      <div className={`relative ${aspectRatio} overflow-hidden border border-brand-ink/10 bg-[#F8F2E8] transition-[border-color] duration-300 group-hover:border-brand-rust/30`}>
        <Link
          href={detailHref}
          className="block h-full w-full"
          aria-label={`View ${item.title}`}
        >
          <Image
            src={previewImage}
            alt={previewAlt}
            width={384}
            height={480}
            priority={priority}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
          />
        </Link>

        {/* Badges - Top Left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {soldOut && (
            <span className="inline-flex items-center px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-white bg-brand-ink rounded-full shadow-sm">
              Sold Out
            </span>
          )}
        </div>

        <div className="absolute bottom-2 right-2 z-20 flex gap-1.5 opacity-100 transition-all duration-300 sm:bottom-3 sm:right-3 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={wishlisted ? `Remove ${item.title} from wishlist` : `Add ${item.title} to wishlist`}
            className="flex h-9 w-9 items-center justify-center border border-brand-ink/10 bg-white text-brand-ink shadow-sm transition-colors hover:border-brand-rust hover:bg-brand-rust hover:text-white"
          >
            {wishlisted ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={soldOut || adding}
            aria-label={soldOut ? "Sold out" : added ? `Added ${item.title} to cart` : `Add ${item.title} to cart`}
            className="flex h-9 w-9 items-center justify-center border border-brand-rust bg-brand-rust text-white shadow-sm transition-colors hover:border-brand-ink hover:bg-brand-ink disabled:cursor-not-allowed disabled:border-brand-ink/30 disabled:bg-brand-ink/30"
          >
            {added ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-1 pb-2 pt-3">
        {/* Category */}
        {categoryTitle && (
          <p className="text-label text-brand-ink/60">
            {categoryTitle}
          </p>
        )}

        {/* Title */}
        <h3 className="text-[15px] font-medium leading-[1.4] text-brand-ink group-hover:text-brand-rust transition-colors line-clamp-2 min-h-[2.625rem]">
          <Link href={detailHref} className="hover:underline">
            {item.title}
          </Link>
        </h3>

        {/* Price */}
        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-base font-semibold text-brand-rust">
            {formatProductPrice(item.discountedPrice)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-brand-ink/40 line-through">
              {formatProductPrice(item.price)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductItem;