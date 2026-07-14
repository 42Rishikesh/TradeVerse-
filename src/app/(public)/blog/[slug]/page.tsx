import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { MOCK_BLOGS } from '@/lib/mock-data';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import BlogDetailClient from './blog-detail-client';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = MOCK_BLOGS.find((b) => b.slug === slug);

  if (!blog) {
    return { title: 'Blog Post Not Found' };
  }

  return {
    title: `${blog.title} — ${SITE_NAME} Blog`,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: 'article',
      publishedTime: blog.publishedAt,
      authors: [blog.author.name],
      url: `${SITE_URL}/blog/${blog.slug}`,
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const blog = MOCK_BLOGS.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = MOCK_BLOGS.filter((b) => b.id !== blog.id).slice(0, 3);

  return <BlogDetailClient blog={blog} relatedBlogs={relatedBlogs} />;
}
