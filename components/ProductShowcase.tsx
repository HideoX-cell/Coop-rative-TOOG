/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProductCategory } from '../types';
import { SiteTranslation } from '../i18n';
import { Phone, ArrowUpRight, Layers } from 'lucide-react';

const CATEGORIES: Array<'Toutes' | ProductCategory> = [
  'Toutes',
  'Mobilier',
  'Arts de la table',
  'Sculpture & Décor',
];

interface ProductShowcaseProps {
  content: SiteTranslation['showcase'];
  onOrderClick: () => void;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  content,
  onOrderClick,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Toutes' | ProductCategory>('Toutes');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProducts =
    selectedCategory === 'Toutes'
      ? content.products
      : content.products.filter((p) => p.category === selectedCategory);

  return (
    <section id="creations" className="py-24 bg-[#F9F8F4] border-t border-stone-200">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-stone-200">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500 mb-3">
              {content.kicker}
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-900 mb-4">
              {content.title}
            </h2>
            <p className="text-base md:text-lg text-stone-600 leading-relaxed">
              {content.subtitle}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label={content.filterAriaLabel}
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const label =
                cat === 'Toutes' ? content.allCategories : content.categoryLabels[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Editorial Product Showcase: Image + Description Aside */}
        <div className="divide-y divide-stone-200">
          {filteredProducts.map((product, index) => {
            const imageOnRight = index % 2 === 1;
            const isBroken = brokenImages[product.id];

            return (
              <article
                key={product.id}
                className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch"
              >
                {/* Product Photograph Column */}
                <div
                  className={`lg:col-span-6 ${
                    imageOnRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative w-full aspect-[4/5] max-h-[540px] rounded-xl overflow-hidden bg-stone-200/60 border border-stone-200">
                    {!isBroken ? (
                      <img
                        src={product.imageUrl}
                        alt={`${product.title} — ${product.woodEssence}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-stone-100 to-stone-200">
                        <Layers className="text-nobel-gold mb-3" size={32} />
                        <div className="font-serif text-xl text-stone-800">{product.title}</div>
                        <div className="text-xs text-stone-500 mt-1">{product.woodEssence}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Product Description Aside Column */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-center ${
                    imageOnRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-stone-500 font-medium mb-3">
                    <span>{content.categoryLabels[product.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.woodEssence}</span>
                  </div>

                  <h3 className="font-serif text-3xl md:text-4xl text-stone-900 mb-5">
                    {product.title}
                  </h3>

                  <p className="text-base md:text-lg text-stone-600 leading-relaxed mb-5 max-w-prose">
                    {product.description}
                  </p>

                  <p className="text-sm text-stone-500 leading-relaxed mb-8 max-w-prose">
                    {product.craftNote}
                  </p>

                  {/* Clean Hairline Specification List */}
                  <dl
                    className={`grid grid-cols-1 ${
                      product.price ? 'sm:grid-cols-2' : ''
                    } gap-4 py-4 mb-8 border-y border-stone-200 text-sm`}
                  >
                    {product.price && (
                      <div>
                        <dt className="text-xs text-stone-500 uppercase tracking-wider mb-1">
                          {content.priceLabel}
                        </dt>
                        <dd className="font-medium text-stone-900 tabular-nums">
                          {product.price}
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-xs text-stone-500 uppercase tracking-wider mb-1">
                        {content.finishLabel}
                      </dt>
                      <dd className="font-medium text-stone-900">{product.finish}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={onOrderClick}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 text-white text-sm font-medium rounded-lg hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{content.orderQuoteCta}</span>
                      <ArrowUpRight size={16} />
                    </button>

                    <a
                      href="tel:+212655662102"
                      className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-stone-700 hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Phone size={15} className="text-nobel-gold" />
                      <span dir="ltr" className="tabular-nums">
                        +212 655662102
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="pt-10 border-t border-stone-200 text-center">
          <p className="font-serif italic text-lg md:text-xl text-stone-700">
            {content.customOrderNote}
          </p>
        </div>
      </div>
    </section>
  );
};
