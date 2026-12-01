import { Post } from "@/.velite";
import Link from "next/link";

interface PostNavLinkProps {
  post: Post;
  direction: "prev" | "next";
}

/*
    상세페이지에서 prev(이전), next(다음) 포스팅 정보 렌더링
*/
export default function PostNavLink({ post, direction }: PostNavLinkProps) {
  const isPrev = direction === "prev";
  const label = isPrev ? "이전 포스트" : "다음 포스트";

  const arrow = (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent text-accent">
      {isPrev ? "←" : "→"}
    </span>
  );

  const text = (
    <span className="min-w-0">
      <span className="block">{label}</span>
      <span className="block truncate font-semibold">{post.title}</span>
    </span>
  );

  return (
    <Link
      href={`/posts/${post.slug}`}
      className={`flex items-center gap-3 rounded-lg border border-border bg-zinc-100 p-4 hover:border-accent ${
        isPrev ? "" : "justify-end text-right"
      }`}
    >
      {isPrev ? (
        <>
          {arrow}
          {text}
        </>
      ) : (
        <>
          {text}
          {arrow}
        </>
      )}
    </Link>
  );
}
