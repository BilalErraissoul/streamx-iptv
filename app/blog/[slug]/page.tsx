import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { AdSlot } from "@/components/AdSlot";
import {
  JsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/lib/seo";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return pageMetadata({ title: "Article", description: "Blog article" });
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          articleJsonLd({
            title: post.title,
            description: post.description,
            slug: post.slug,
            date: post.date,
          }),
        ]}
      />

      <article className="container-px max-w-3xl py-12">
        <nav className="text-xs text-muted">
          <Link href="/blog" className="hover:text-foreground">Blog</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{post.title}</span>
        </nav>

        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span key={t} className="badge bg-surface-2 text-muted">{t}</span>
          ))}
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-3 flex items-center gap-3 text-xs text-muted">
          <span>{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>

        <div className="my-8 flex h-48 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-6xl">
          📺
        </div>

        <AdSlot slot="5566778899" className="mb-8" />

        <div
          className="prose-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <AdSlot slot="6677889900" className="my-10" />

        <div className="card mt-8 p-6 text-center">
          <h2 className="font-display text-xl font-bold">Get your IPTV subscription today</h2>
          <p className="mt-2 text-sm text-muted">
            10,000+ channels in 4K, instant delivery and 24/7 support.
          </p>
          <Link href="/pricing" className="btn-accent mt-5">View plans</Link>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 font-display text-lg font-semibold">Keep reading</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="card p-5 transition hover:border-primary">
                  <h4 className="font-display text-sm font-semibold leading-snug">{r.title}</h4>
                  <p className="mt-2 text-xs text-muted">{r.readingTime}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
