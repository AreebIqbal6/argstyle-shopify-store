import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BLOG_ARTICLES } from '@/lib/data/blog';

export const metadata: Metadata = {
  title: 'Life with kids',
  description:
    'Inspiring stories about people, families, natural wardrobes, and everyday creativity from ARG Style.',
};

export default function LifeWithKidsPage() {
  return (
    <div className="w-full bg-white pb-20">
      {/* Editorial Intro Header matching Copenhagen Colors Life with Kids */}
      <section className="max-w-[920px] mx-auto px-6 pt-14 pb-12 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#7C94B4] mb-3">
          ARG STYLE JOURNAL
        </p>
        <h1 className="text-[30px] sm:text-[42px] font-semibold uppercase tracking-[0.14em] text-black mb-6">
          LIFE WITH KIDS
        </h1>
        <div className="space-y-4 text-[14px] font-light text-[#1C1D1D] leading-[1.8]">
          <p className="text-[16px] font-normal">
            Welcome to the colorful world of ARG Style!
          </p>
          <p>
            Here, we share inspiring stories about people, families, and communities in all their
            beautiful forms. Through personal interviews, we celebrate diversity, creativity,
            thoughtful wardrobes, and the everyday connections that bring families together across
            generations.
          </p>
        </div>
      </section>

      {/* 2-Column Journal Stories Grid */}
      <section className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
          {BLOG_ARTICLES.map((article) => (
            <article key={article.slug} className="group flex flex-col">
              <Link
                href={`/blogs/life-with-kids/${article.slug}`}
                className="block aspect-[4/3] overflow-hidden rounded-[6px] bg-[#F2F2F2] mb-5"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </Link>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7C94B4] mb-1.5">
                {article.category}
              </span>
              <h2 className="text-[20px] font-semibold text-black mb-1">
                <Link
                  href={`/blogs/life-with-kids/${article.slug}`}
                  className="hover:text-[#7C94B4] transition-colors"
                >
                  {article.author}
                </Link>
              </h2>
              <h3 className="text-[14px] font-medium text-[#1C1D1D] mb-2">{article.title}</h3>
              <p className="text-[13px] font-light text-neutral-600 leading-relaxed mb-4">
                {article.excerpt}
              </p>
              <Link
                href={`/blogs/life-with-kids/${article.slug}`}
                className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black underline underline-offset-4 hover:text-[#7C94B4] mt-auto"
              >
                Read Story
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
