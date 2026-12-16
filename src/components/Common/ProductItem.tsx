"use client";

import React, { useState } from "react";
import Image from "@/components/Common/BrandedImage";
import { Product } from "@/types/product";
import { addProductToCart } from "@/lib/cart-service";
import { addItemToWishlist } from "@/redux/features/wishlist-slice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { updateQuickView } from "@/redux/features/quickView-slice";
import Link from "next/link";
import { getProductPreviewAlt, getProductPreviewUrl } from "@/lib/product-images";
import { productHref } from "@/lib/routes";
import {
  conditionLabel,
  formatProductPrice,
} from "@/lib/product-display";

type ProductItemProps = {
  item: Product;
  compact?: boolean;
  priority?: boolean;
};

const ProductItem = ({ item, compact = false, priority = false }: ProductItemProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { openModal } = useModalContext();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const detailHref = productHref(item.slug);
  const previewImage = getProductPreviewUrl(item);
  const previewAlt = getProductPreviewAlt(item);
  const condition = conditionLabel(item.conditionGrade);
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

  const handleQuickView = () => {
    dispatch(updateQuickView({ ...item }));
    openModal();
  };

  const aspectRatio = compact ? "aspect-square" : "aspect-[4/5]";

  return (
    <article className="group relative flex flex-col h-full bg-white border border-brand-ink/10 rounded-xl overflow-hidden transition-all duration-300 hover:border-brand-rust/30 hover:shadow-lg hover:-translate-y-1">
      {/* Image Container - Consistent Aspect Ratio */}
      <div className={`relative ${aspectRatio} overflow-hidden bg-brand-cream/50`}>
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
          {hasDiscount && !soldOut && (
            <span className="inline-flex items-center px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-white bg-brand-rust rounded-full shadow-sm">
              Sale
            </span>
          )}
          {condition && !soldOut && !hasDiscount && (
            <span className="inline-flex items-center px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-ink bg-brand-cream/95 rounded-full shadow-sm border border-brand-ink/10">
              {condition}
            </span>
          )}
        </div>

        {/* Quick Actions - Bottom, Reveal on Hover */}
        <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          {/* Quick View */}
          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${item.title}`}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-brand-ink bg-white/95 backdrop-blur-sm border border-brand-ink/10 rounded-lg shadow-sm hover:bg-brand-ink hover:text-brand-cream transition-all duration-200"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            <span className="hidden sm:inline">Quick View</span>
          </button>

          {/* Wishlist */}
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={wishlisted ? `Remove ${item.title} from wishlist` : `Add ${item.title} to wishlist`}
            className="flex items-center justify-center w-10 h-10 text-brand-ink bg-white/95 backdrop-blur-sm border border-brand-ink/10 rounded-lg shadow-sm hover:bg-brand-rust hover:text-white hover:border-brand-rust transition-all duration-200"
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

          {/* Add to Cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={soldOut || adding}
            aria-label={soldOut ? "Sold out" : added ? `Added ${item.title} to cart` : `Add ${item.title} to cart`}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold text-white bg-brand-rust border border-brand-rust rounded-lg shadow-sm hover:bg-brand-ink hover:border-brand-ink disabled:cursor-not-allowed disabled:bg-brand-ink/30 disabled:border-brand-ink/30 transition-all duration-200"
          >
            {added ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span className="hidden sm:inline">Added</span>
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <span className="hidden sm:inline">Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 space-y-2">
        {/* Category */}
        {categoryTitle && (
          <p className="text-[11px] font-medium uppercase tracking-wider text-brand-ink/50">
            {categoryTitle}
          </p>
        )}

        {/* Title */}
        <h3 className="text-sm font-medium leading-snug text-brand-ink group-hover:text-brand-rust transition-colors line-clamp-2 min-h-[3rem]">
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