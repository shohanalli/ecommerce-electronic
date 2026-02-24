// src/components/FeatureDesign.jsx
import React from "react";
import featureDesignData from "../../../data/featureDesignData";
import { useCart } from "../../common/cartContext/CartContext";

export default function FeatureDesign() {
  const data = featureDesignData;
const { addItem } = useCart();
  const getPriceClass = (priceColor) => {
    if (priceColor === "accent") return "text-[rgb(var(--color-accent))]";
    return "text-[rgb(var(--color-danger))]";
  };

  return (
    <section
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 md:py-5 bg-[rgb(var(--color-background))] text-[rgb(var(--color-text))]"
      data-purpose="feature-design-container"
    >
      {/* Section Header */}
      <header className="flex justify-between items-center mb-8 border-b border-[rgb(var(--color-border))] pb-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[rgb(var(--color-text))]">
          {data.sectionTitle}
        </h2>

        <a
          className="flex items-center text-[rgb(var(--color-primary))] font-semibold hover:underline group"
          href={data.viewMoreHref}
        >
          View More
          <svg
            className="h-5 w-5 ml-1 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M14 5l7 7m0 0l-7 7m7-7H3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </a>
      </header>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="product-grid">
        {data.products.map((p) => (
          <article
            key={p.id}
            className="product-card flex items-center p-4 bg-[rgb(var(--color-background-soft))] rounded-lg border border-[rgb(var(--color-border))] cursor-pointer"
          >
            <a className="w-1/3 flex-shrink-0 bg-white p-2 rounded" href="product-details">
              <img alt={p.title} className="w-full h-auto object-contain" src={p.image} />
            </a>

            <div className="ml-4 flex-grow">
              <span className="text-[10px] font-bold tracking-widest text-[rgb(var(--color-text-muted))] uppercase">
                {p.tag}
              </span>

              <a className="text-sm font-semibold line-clamp-1" href="product-details">{p.title}</a>

              <a className="mt-1 flex items-center gap-2" href="product-details">
                <span className="text-[rgb(var(--color-text-muted))] line-through text-xs">
                  ${Number(p.oldPrice).toFixed(2)}
                </span>
                <span className={`${getPriceClass(p.priceColor)} font-bold`}>
                  ${Number(p.price).toFixed(2)}
                </span>
              </a>

              <button
                                      type="button"
                        onClick={() =>
                          addItem({
                            id: p.id,
                            title: p.title,
                            price: p.salePrice ?? p.price,
                            image: p.image,
                            qty: 1,
                            variant: p.colorName ?? "",
                          })
                        }
               className="mt-2 text-xs font-bold text-[rgb(var(--color-primary))] hover:text-white hover:bg-[rgb(var(--color-primary))] border border-[rgb(var(--color-primary))] px-3 py-1 rounded transition-colors uppercase cursor-pointer">
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}