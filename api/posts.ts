import { apiClient } from './client';
import type {
  ApiResponse,
  GetPostsParams,
  PostsResponse,
} from './types';

export const getPosts = async (
  params?: GetPostsParams,
): Promise<ApiResponse<PostsResponse>> => {
  const response = await apiClient.get<ApiResponse<PostsResponse>>('/posts', {
    params,
  });
  return response.data;
};
