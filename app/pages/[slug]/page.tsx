import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EDITORIAL_PAGES } from '@/lib/data/pages';
import { EditorialPageView } from '@/components/pages/EditorialPageView';

export async function generateStaticParams() {
  return Object.keys(EDITORIAL_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = EDITORIAL_PAGES[slug];
  if (!page) return { title: 'Page Not Found' };
  return {
    title: page.title,
    description: page.metaDescription,
  };
}

export default async function EditorialPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = EDITORIAL_PAGES[slug];
  if (!page) notFound();
  return <EditorialPageView page={page} />;
}
