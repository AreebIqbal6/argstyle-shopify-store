import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllCatalogProducts, getProductsByCollection } from '@/lib/data/products';
import { HeroSlideshow } from '@/components/home/HeroSlideshow';
import { ProductGrid } from '@/components/product/ProductGrid';
import { EditorialTrio } from '@/components/home/EditorialTrio';
import { GreenerChoiceSection } from '@/components/home/GreenerChoiceSection';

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
  const row4 = getProductsByCollection(products, 'babynest-lifts').slice(0, 5);

  return (
    <div className="w-full bg-white">
      {/* 1. Full-Bleed 3-Slide Editorial Hero Carousel */}
      <HeroSlideshow />

      {/* 2. Featured Collection Row 1 */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-8">
        <SectionHeader
          eyebrow="Seasonal Highlights"
          title="Autumn/Winter ’26 Arrivals"
          href="/collections/autumn-winter-26"
          linkLabel="View collection"
        />
        <ProductGrid products={row1} columns={5} collectionHandle="highlighted-main" />
      </section>

      {/* 3. Featured Collection Row 2 */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
        <SectionHeader
          eyebrow="Organic Wardrobe"
          title="Everyday Knitwear, Denim & Layers"
          href="/collections/baby-and-kids-clothing"
          linkLabel="Shop all clothing"
        />
        <ProductGrid products={row2} columns={5} collectionHandle="main-page" />
      </section>

      {/* 4. Editorial Chapter Statement */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-4 text-center">
        <p className="text-[11px] font-normal uppercase tracking-[0.24em] text-[#7C94B4] mb-2">
          Thoughtful Scandinavian Utility
        </p>
        <h2 className="max-w-3xl mx-auto text-[20px] sm:text-[26px] font-medium uppercase tracking-[0.06em] text-[#1C1D1D] leading-snug">
          Discover Our Multifunctional Baby Lift &amp; Playmat
        </h2>
      </section>

      {/* 5. Featured Collection Row 3 */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
        <ProductGrid products={row3} columns={5} collectionHandle="frontpage" />
      </section>

      {/* 6. 3-Column Editorial Lookbook Trio with GSAP ScrollTrigger */}
      <EditorialTrio />

      {/* 7. Equipment & Baby Lift Row 4 */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8">
        <SectionHeader
          eyebrow="Nursery & Equipment"
          title="Baby Lifts, Nests & Quilted Playmats"
          href="/collections/babynest-lifts"
          linkLabel="Explore equipment"
        />
        <ProductGrid products={row4} columns={5} collectionHandle="babynest-lifts" />
      </section>

      {/* 8. A GREENER CHOICE Sage Banner + 7-Icon Sustainability Certification Grid */}
      <GreenerChoiceSection />
    </div>
  );
}
