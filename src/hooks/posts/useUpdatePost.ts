import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsApi } from '../../services/api';
import { IPost, IPostFormData, IPaginatedResponse } from '../../types/post';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { POSTS_QUERY_KEY } from './constants';

export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: IPostFormData }) =>
      postsApi.updatePost(id, data),
    onSuccess: (updatedPost: IPost) => {
      queryClient.setQueryData([POSTS_QUERY_KEY, updatedPost.id], updatedPost);

      queryClient.setQueriesData<IPaginatedResponse<IPost>>(
        { queryKey: [POSTS_QUERY_KEY] },
        (oldData) => {
          if (!oldData?.data) return oldData;

          return {
            ...oldData,
            data: oldData.data.map(post =>
              post.id === updatedPost.id ? updatedPost : post
            ),
          };
        }
      );

      message.success(t('notifications.updateSuccess'));
    },
    onError: () => {
      message.error(t('notifications.updateError'));
    },
  });
};
