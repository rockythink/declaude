export type FeedSort = "newest" | "top";

export type PostCard = {
  id: string;
  body: string;
  tag: string | null;
  upvoteCount: number;
  replyCount: number;
  createdAt: string;
  pinned: boolean;
  author: string;
  authorId: string;
  mine: boolean;
  upvoted: boolean;
  reactions: Record<string, number>;
  myReactions: string[];
  lostCents: number | null;
  unusedDays: number | null;
};

export type ReplyCard = {
  id: string;
  body: string;
  createdAt: string;
  author: string;
  authorId: string;
  mine: boolean;
};

export type TagCount = {
  tag: string;
  count: number;
};

export type LossBucket = {
  label: string;
  count: number;
  cents: number;
};

export type Stats = {
  users: number;
  posts: number;
  upvotes: number;
  bannedPosts: number;
  refundPosts: number;
  reactions: number;
  lostCents: number;
  victims: number;
  tagCounts: TagCount[];
  lossBuckets: LossBucket[];
  spark: number[];
};
