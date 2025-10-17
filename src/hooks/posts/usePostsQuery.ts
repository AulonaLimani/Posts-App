import { useQuery } from '@tanstack/react-query';
import { postsApi } from '../../services/api';
import { IPostFilters } from '../../types/post';
import { POSTS_QUERY_KEY } from './constants';

export const usePosts = (filters?: IPostFilters) => {
  return useQuery({
    queryKey: [POSTS_QUERY_KEY, filters],
    queryFn: () => postsApi.getPosts(filters),
  });
};

export const usePost = (id: string) => {
  return useQuery({
    queryKey: [POSTS_QUERY_KEY, id],
    queryFn: () => postsApi.getPostById(id),
    enabled: !!id,
  });
};
