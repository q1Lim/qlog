import { Post } from "@/.velite";

export default function getSortedPublishedPosts(posts: Post[]) {
  return posts
    .filter((post) => post.published)
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}
