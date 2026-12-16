"use client";

import React from "react";
import { Product } from "@/types/product";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { updateQuickView } from "@/redux/features/quickView-slice";
import { addProductToCart } from "@/lib/cart-service";
import { addItemToWishlist } from "@/redux/features/wishlist-slice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import Link from "next/link";
import Image from "@/components/Common/BrandedImage";
import { getProductPreviewAlt, getProductPreviewUrl } from "@/lib/product-images";
import { productHref } from "@/lib/routes";
import { formatProductPrice } from "@/lib/product-display";

const SingleListItem = ({ item }: { item: Product }) => {
  const { openModal } = useModalContext();
  const dispatch = useDispatch<AppDispatch>();
  const previewImage = getProductPreviewUrl(item);
  const previewAlt = getProductPreviewAlt(item);
  const detailHref = productHref(item.slug);

  const handleQuickView = () => {
    dispatch(updateQuickView({ ...item }));
    openModal();
  };

  const handleAddToCart = async () => {
    if (!item.slug) return;
    await addProductToCart(dispatch, { slug: item.slug, quantity: 1 });
  };

  const handleWishlist = () => {
    dispatch(
      addItemToWishlist({
        ...item,
        status: "available",
        quantity: 1,
      })
    );
  };

  const hasDiscount = item.price > item.discountedPrice;

  return (
    <article className="group relative flex flex-col sm:flex-row bg-white border border-brand-ink/10 rounded-xl overflow-hidden transition-all duration-300 hover:border-brand-rust/30 hover:shadow-lg">
      {/* Image - 1:1 Aspect Ratio for List View */}
      <div className="relative sm:min-w-[200px] sm:max-w-[200px] sm:flex-shrink-0 aspect-square overflow-hidden bg-brand-cream/50">
        <Link
          href={detailHref}
          className="block h-full w-full"
          aria-label={`View ${item.title}`}
        >
          <Image
            src={previewImage}
            alt={previewAlt}
            width={300}
            height={300}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, 200px"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
          />
        </Link>

        {/* Quick Actions Overlay - Reveal on Hover */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-brand-ink/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${item.title}`}
            className="flex items-center justify-center w-10 h-10 text-white bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-200"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${item.title} to cart`}
            className="flex items-center justify-center w-10 h-10 text-white bg-brand-rust/90 border border-brand-rust rounded-lg hover:bg-brand-ink/90 hover:border-brand-ink transition-all duration-200"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>

          <button
            type="button"
            onClick={handleWishlist}
            aria-label={`Add ${item.title} to wishlist`}
            className="flex items-center justify-center w-10 h-10 text-white bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-200"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-6 sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base sm:text-lg font-medium leading-snug text-brand-ink group-hover:text-brand-rust transition-colors line-clamp-1 sm:line-clamp-2">
            <Link href={detailHref} className="hover:underline">
              {item.title}
            </Link>
          </h3>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-2">
            <div className="flex items-center gap-0.5" aria-label="Rating: 5 out of 5 stars">
              <Image src="/images/icons/icon-star.svg" alt="" width={14} height={14} className="text-brand-gold" />
              <Image src="/images/icons/icon-star.svg" alt="" width={14} height={14} className="text-brand-gold" />
              <Image src="/images/icons/icon-star.svg" alt="" width={14} height={14} className="text-brand-gold" />
              <Image src="/images/icons/icon-star.svg" alt="" width={14} height={14} className="text-brand-gold" />
              <Image src="/images/icons/icon-star.svg" alt="" width={14} height={14} className="text-brand-gold" />
            </div>
            <span className="text-sm text-brand-ink/50">({item.reviews ?? 0})</span>
          </div>
        </div>

        {/* Price & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
          <div className="flex items-baseline gap-2">
            <span className="text-lg sm:text-xl font-semibold text-brand-rust">
              {formatProductPrice(item.discountedPrice)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-brand-ink/40 line-through">
                {formatProductPrice(item.price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleQuickView}
              aria-label={`Quick view ${item.title}`}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-brand-ink bg-brand-cream border border-brand-ink/10 rounded-lg hover:bg-brand-ink/5 transition-all duration-200"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <span className="hidden sm:inline">Quick View</span>
            </button>

            <button
              type="button"
              onClick={handleWishlist}
              aria-label={`Add ${item.title} to wishlist`}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-brand-ink bg-brand-cream border border-brand-ink/10 rounded-lg hover:bg-brand-ink/5 transition-all duration-200"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              <span className="hidden sm:inline">Wishlist</span>
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              aria-label={`Add ${item.title} to cart`}
              className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-brand-rust border border-brand-rust rounded-lg hover:bg-brand-ink hover:border-brand-ink transition-all duration-200"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className="hidden sm:inline">Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default SingleListItem;