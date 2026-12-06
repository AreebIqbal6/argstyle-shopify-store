import React from 'react';
import { getAllCatalogProducts, getProductsByCollection } from '@/lib/data/products';
import { HeroSlideshow } from '@/components/home/HeroSlideshow';
import { ProductGrid } from '@/components/product/ProductGrid';
import { EditorialTrio } from '@/components/home/EditorialTrio';
import { GreenerChoiceSection } from '@/components/home/GreenerChoiceSection';

export const revalidate = 60;

export default async function HomePage() {
  const products = await getAllCatalogProducts();

  const row1 = getProductsByCollection(products, 'highlighted-main').slice(0, 5);
  const row2 = getProductsByCollection(products, 'main-page').slice(0, 5);
  const row3 = getProductsByCollection(products, 'frontpage').slice(0, 5);
  const row4 = getProductsByCollection(products, 'babynest-lifts').slice(0, 5);

  return (
    <div className="w-full bg-white">
      {/* 1. Full-Bleed 3-Slide Hero Carousel (670px) */}
      <HeroSlideshow />

      {/* 2. Featured Collection Row 1 (5 Columns) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-8">
        <ProductGrid products={row1} columns={5} collectionHandle="highlighted-main" />
      </section>

      {/* 3. Featured Collection Row 2 (5 Columns) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
        <ProductGrid products={row2} columns={5} collectionHandle="main-page" />
      </section>

      {/* 4. Centered Statement Heading */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8 text-center">
        <h2 className="text-[18px] sm:text-[22px] font-semibold uppercase tracking-[0.06em] text-black">
          DISCOVER OUR MULTIFUNCTIONAL BABY LIFT AND PLAYMAT!
        </h2>
      </section>

      {/* 5. Featured Collection Row 3 (5 Columns) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-6">
        <ProductGrid products={row3} columns={5} collectionHandle="frontpage" />
      </section>

      {/* 6. 3-Column Rounded Editorial Lifestyle Trio */}
      <EditorialTrio />

      {/* 7. Equipment & Baby Lift Row 4 (5 Columns) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-6">
        <ProductGrid products={row4} columns={5} collectionHandle="babynest-lifts" />
      </section>

      {/* 8. A GREENER CHOICE Sage Banner + 7-Icon Sustainability Certification Grid */}
      <GreenerChoiceSection />
    </div>
  );
}
