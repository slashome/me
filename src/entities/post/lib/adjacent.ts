import type { Post } from '../model/post';

export interface AdjacentPosts {
  previous?: Post;
  next?: Post;
}

export function adjacentPosts(newestFirst: Post[], post: Post): AdjacentPosts {
  const index = newestFirst.findIndex((candidate) => candidate.id === post.id);
  return { previous: newestFirst[index + 1], next: index > 0 ? newestFirst[index - 1] : undefined };
}
