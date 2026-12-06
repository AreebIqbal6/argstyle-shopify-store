import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { POLICY_PAGES } from '@/lib/data/pages';
import { PolicyPageView } from '@/components/pages/PolicyPageView';

export async function generateStaticParams() {
  return Object.keys(POLICY_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const policy = POLICY_PAGES[slug];
  if (!policy) return { title: 'Policy Not Found' };
  return { title: policy.title };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = POLICY_PAGES[slug];
  if (!policy) notFound();
  return <PolicyPageView policy={policy} />;
}
