import { useInfiniteQuery } from '@tanstack/react-query';
import { getPosts } from '@/api/posts';
import type { GetPostsParams } from '@/api/types';

export const useInfinitePosts = (params?: Omit<GetPostsParams, 'cursor'>) =>
  useInfiniteQuery({
    queryKey: ['posts', params],
    queryFn: ({ pageParam }) => getPosts({ ...params, cursor: pageParam }),
    initialPageParam: '',
    select: (data) => data?.pages.flatMap((page) => page.data.posts) ?? [],
    getNextPageParam: (lastPage) =>
      lastPage.data.hasMore ? (lastPage.data.nextCursor ?? undefined) : undefined,
  });
