import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_ARTICLES, getBlogArticle } from '@/lib/data/blog';
import { getAllCatalogProducts } from '@/lib/data/products';
import { ProductGrid } from '@/components/product/ProductGrid';

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) return { title: 'Article Not Found' };
  return {
    title: `${article.author} — ${article.title}`,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) notFound();

  const allProducts = await getAllCatalogProducts();
  const featured = article.featuredHandles
    .map((h) => allProducts.find((p) => p.handle === h))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <article className="w-full bg-white pb-20">
      <div className="max-w-[900px] mx-auto px-6 pt-12 pb-8 text-center">
        <nav aria-label="Breadcrumb" className="text-[12px] font-light text-neutral-500 mb-3">
          <Link href="/" className="hover:underline">
            Home
          </Link>{' '}
          /{' '}
          <Link href="/blogs/life-with-kids" className="hover:underline">
            Life with kids
          </Link>
        </nav>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7C94B4] mb-2">
          {article.category} • {article.date} • {article.readTime}
        </p>
        <h1 className="text-[28px] sm:text-[36px] font-semibold text-black leading-tight mb-3">
          {article.title}
        </h1>
        <p className="text-[14px] font-light text-neutral-600">Featuring {article.author}</p>
      </div>

      <div className="max-w-[1040px] mx-auto px-6 mb-12">
        <div className="aspect-[16/9] overflow-hidden rounded-[8px] bg-[#F2F2F2]">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="max-w-[740px] mx-auto px-6 space-y-8">
        <p className="text-[16px] font-light text-[#1C1D1D] leading-[1.8]">{article.intro}</p>

        {article.sections.map((sec, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-[18px] font-semibold text-black">{sec.question}</h2>
            <p className="text-[14px] font-light text-[#1C1D1D] leading-[1.85]">{sec.answer}</p>
          </section>
        ))}

        <div className="pt-6 border-t border-[#E8E8E1]">
          <Link
            href="/blogs/life-with-kids"
            className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#7C94B4] hover:underline"
          >
            ← Back to Life with kids
          </Link>
        </div>
      </div>

      {featured.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-6 mt-16 pt-12 border-t border-[#E8E8E1]">
          <h2 className="text-center text-[18px] font-medium uppercase tracking-[0.18em] text-black mb-8">
            Shop the Story
          </h2>
          <ProductGrid products={featured} columns={4} />
        </section>
      )}
    </article>
  );
}
