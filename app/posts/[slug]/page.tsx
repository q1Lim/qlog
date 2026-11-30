import { posts } from "@/.velite";
import Toc from "@/components/toc";
import { formatDate } from "@/util/format";
import { run } from "@mdx-js/mdx";
import { notFound } from "next/navigation";
import Link from "next/link";
import * as runtime from "react/jsx-runtime";
import getSortedPublishedPosts from "@/util/post";

/*
  slug로 찾아 MDX Body를 실제 컴포넌트로 렌더링 작업
*/

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post || !post.published) {
    notFound();
  }

  const { default: MDXContent } = await run(post.body, {
    ...runtime,
    baseUrl: import.meta.url,
  });

  // prev, next 포스트 정보를 위한 현재 포스트의 인덱스 추출
  const sortedPosts = getSortedPublishedPosts(posts);

  const postIndex = sortedPosts.findIndex((pi) => pi.slug === post.slug);

  const prevPost = sortedPosts[postIndex + 1];
  const nextPost = sortedPosts[postIndex - 1];

  return (
    <>
      <Toc toc={post.toc} />
      <article className="prose max-w-none py-8 prose-zinc">
        <h1 className="font-semibold">{post.title}</h1>
        <div className="flex justify-end pb-2 text-sm text-muted">
          {formatDate(post.date)}
        </div>
        <MDXContent />
      </article>
      <nav className="grid grid-cols-2 gap-4 border-border py-8 text-sm">
        {prevPost ? (
          <Link
            href={`/posts/${prevPost.slug}`}
            className="flex items-center gap-3 rounded-lg border border-border bg-zinc-100 p-4 hover:border-accent"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent text-accent">
              ←
            </span>
            <span className="min-w-0">
              <span className="block">이전 포스트</span>
              <span className="block truncate font-semibold">
                {prevPost.title}
              </span>
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextPost ? (
          <Link
            href={`/posts/${nextPost.slug}`}
            className="flex items-center justify-end gap-3 rounded-lg border border-border bg-zinc-100 p-4 text-right hover:border-accent"
          >
            <span className="min-w-0">
              <span className="block">다음 포스트</span>
              <span className="block truncate font-semibold">
                {nextPost.title}
              </span>
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent text-accent">
              →
            </span>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </>
  );
}
