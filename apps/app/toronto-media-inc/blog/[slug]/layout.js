import { notFound } from 'next/navigation';
import { pageMeta } from '../../../../lib/seo';
import { POSTS } from '../posts';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return pageMeta({
    title: post.title.length > 52 ? post.title : `${post.title} | Toronto Media`,
    absolute: true,
    description: post.excerpt,
    path: `/toronto-media-inc/blog/${post.slug}`,
  });
}

export default async function Layout({ children, params }) {
  const { slug } = await params;
  if (!POSTS.some((p) => p.slug === slug)) notFound();
  return children;
}
