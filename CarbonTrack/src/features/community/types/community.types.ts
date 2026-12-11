export interface Author {
  id: string;
  name: string;
  avatarUrl: string | null;
  lastActiveAt?: string | null;
}

export interface Post {
  id: string;
  author: Author;
  content: string;
  imageUrls: string[];
  likeCount: number;
  likedByMe: boolean;
  recentLikers: Author[];
  previewComments: Comment[];
  commentCount: number;
  shareCount: number;
  sharedByMe: boolean;
  createdAt: string;
  canDelete: boolean;
}

export interface FeedPage {
  posts: Post[];
  page: number;
  hasMore: boolean;
}

export interface Comment {
  id: string;
  author: Author;
  content: string;
  createdAt: string;
  canDelete: boolean;
  likeCount: number;
  likedByMe: boolean;
  parentId: string | null;
  replyCount: number;
}

export interface LikeResult {
  likeCount: number;
  likedByMe: boolean;
  recentLikers?: Author[];
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatarUrl: string | null;
  points: number;
  lastActiveAt?: string | null;
}
