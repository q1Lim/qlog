import { Post } from "@/.velite";

/* 
   getSortedPublishedPosts(): published된 포스트 기준으로 최신순 정렬하는 함수
   같은 날짜에 여러 글이 있을 때도 호출마다 순서가 달라지지 않도록 slug로 보조 정렬함
*/

export function getSortedPublishedPosts(posts: Post[]) {
  return posts
    .filter((post) => post.published)
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
    );
}
