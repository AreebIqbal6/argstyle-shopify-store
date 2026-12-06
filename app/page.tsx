import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllCatalogProducts, getProductsByCollection } from '@/lib/data/products';
import { HeroSlideshow } from '@/components/home/HeroSlideshow';
import { ProductGrid } from '@/components/product/ProductGrid';
import { EditorialTrio } from '@/components/home/EditorialTrio';

export const revalidate = 60;

function SectionHeader({
  eyebrow,
  title,
  href,
  linkLabel = 'Explore all',
}: {
  eyebrow: string;
  title: string;
  href: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6 sm:mb-7 pb-3 border-b border-[#E8E8E1]/80">
      <div>
        <p className="text-[10.5px] font-normal uppercase tracking-[0.22em] text-[#7C94B4]">
          {eyebrow}
        </p>
        <h2 className="text-[18px] sm:text-[21px] font-medium tracking-[0.02em] text-[#1C1D1D] mt-0.5">
          {title}
        </h2>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-[11.5px] font-normal uppercase tracking-[0.18em] text-[#321004] hover:text-[#7C94B4] transition-colors shrink-0 pb-0.5"
      >
        <span>{linkLabel}</span>
        <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
      </Link>
    </div>
  );
}

export default async function HomePage() {
  const products = await getAllCatalogProducts();

  const row1 = getProductsByCollection(products, 'highlighted-main').slice(0, 5);
  const row2 = getProductsByCollection(products, 'main-page').slice(0, 5);
  const row3 = getProductsByCollection(products, 'frontpage').slice(0, 5);

  return (
    <div className="w-full bg-white pb-16">
      {/* 1. Full-Bleed Editorial Hero Carousel */}
      <HeroSlideshow />

      {/* 2. Featured Collection Row 1 — ARG Signature Arrivals (Men, Youth & Seasonal) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-8">
        <SectionHeader
          eyebrow="ARG Signature Drop"
          title="New Arrivals for Men, Women & Youth"
          href="/collections/new-in"
          linkLabel="View all new"
        />
        <ProductGrid products={row1} columns={5} collectionHandle="highlighted-main" />
      </section>

      {/* 3. 3-Column ARG Signature Editorial Lookbook featuring all 3 uploaded ARG photos */}
      <EditorialTrio />

      {/* 4. Featured Collection Row 2 — Outerwear, Knitwear & Denim */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
        <SectionHeader
          eyebrow="Complete Wardrobe"
          title="Outerwear, Denim, Knitwear & Everyday Layers"
          href="/collections/all"
          linkLabel="Shop all clothing"
        />
        <ProductGrid products={row2} columns={5} collectionHandle="main-page" />
      </section>

      {/* 5. Featured Collection Row 3 — Denim, Polos, Chinos & Footwear */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-12">
        <SectionHeader
          eyebrow="Bestsellers Across Pakistan"
          title="Polos, Trousers, Knitwear & Handcrafted Boots"
          href="/collections/bestsellers"
          linkLabel="Explore bestsellers"
        />
        <ProductGrid products={row3} columns={5} collectionHandle="frontpage" />
      </section>

      {/* 6. Pakistan Delivery & Payments Strip (Clean, Zero Certifications) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-b border-[#E8E8E1] py-10 text-center">
          <div className="space-y-1.5 px-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
              Nationwide Delivery Across Pakistan
            </p>
            <p className="text-[13px] font-light text-neutral-600">
              Free tracked shipping via TCS, Leopards &amp; PostEx on orders over Rs. 5,000.
            </p>
          </div>
          <div className="space-y-1.5 px-4 md:border-x md:border-[#E8E8E1]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
              Cash on Delivery &amp; Local Payments
            </p>
            <p className="text-[13px] font-light text-neutral-600">
              Pay with COD at your doorstep, JazzCash, Easypaisa, Visa/Mastercard, or Raast.
            </p>
          </div>
          <div className="space-y-1.5 px-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
              14-Day Easy Size Exchange
            </p>
            <p className="text-[13px] font-light text-neutral-600">
              Hassle-free exchanges and dedicated Pakistan customer care Monday to Saturday.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
