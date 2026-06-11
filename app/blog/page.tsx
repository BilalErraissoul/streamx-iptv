import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { Reveal } from "@/components/Reveal";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "IPTV Blog 2026 — Guides, Reviews & Streaming Tips",
  description:
    "Expert IPTV guides, buyer's advice and setup tutorials for 2026. Learn how to watch the World Cup 2026, choose the best IPTV service and fix buffering.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <section className="container-px py-12 text-center">
        <Reveal>
          <h1 className="font-display text-4xl font-bold sm:text-5xl">IPTV Blog</h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Guides, reviews and tips to get the most out of your IPTV
            subscription in 2026.
          </p>
        </Reveal>
      </section>

      <section className="container-px">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="card flex h-full flex-col overflow-hidden transition hover:border-primary"
              >
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20 text-5xl">
                  📺
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 2).map((t) => (
                      <span key={t} className="badge bg-surface-2 text-muted">{t}</span>
                    ))}
                  </div>
                  <h2 className="mt-3 font-display text-lg font-semibold leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-muted">{post.description}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted">
                    <span>{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                    <span>{post.readingTime}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-px py-12">
        <AdSlot slot="4455667788" className="mx-auto max-w-3xl" />
      </section>
    </>
  );
}
