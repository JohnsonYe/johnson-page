export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
};

// Add writing here when there is a post to publish.
// Example:
// { slug: "verification-harness", title: "Verification harness notes", date: "2026-12", summary: "..." }
export const posts: Post[] = [];
