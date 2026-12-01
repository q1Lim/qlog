import { posts } from "@/.velite";
import Toc from "@/components/toc";
import PostNavLink from "@/components/post-nav-link";
import { formatDate } from "@/util/format";
import { run } from "@mdx-js/mdx";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import { getSortedPublishedPosts } from "@/util/post";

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
      <nav className="grid grid-cols-2 gap-4 py-8 text-sm">
        {prevPost ? <PostNavLink post={prevPost} direction="prev" /> : <div />}
        {nextPost ? <PostNavLink post={nextPost} direction="next" /> : <div />}
      </nav>
    </>
  );
}
