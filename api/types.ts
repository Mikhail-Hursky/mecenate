export type PostTier = 'free' | 'paid';

export interface Post {
  id: string;
  title: string;
  body: string;
  tier: PostTier;
  author: {
    id: string;
    displayName: string;
    avatarUrl: string;
  };
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  createdAt: string;
  coverUrl: string;
}

export interface PostDetail extends Post {
  body: string;
}

export interface ApiResponse<T> {
  ok: boolean;
  data: T;
}

export interface PostsResponse {
  posts: Post[];
  hasMore: boolean;
  nextCursor: string;
}

export interface PostDetailResponse {
  post: PostDetail;
}

export interface LikeResponse {
  is_liked: boolean;
  likes_count: number;
}

export interface GetPostsParams {
  limit?: number;
  cursor?: string;
  tier?: PostTier;
  simulate_error?: boolean;
}
