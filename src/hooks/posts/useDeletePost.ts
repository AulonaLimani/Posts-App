import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsApi } from '../../services/api';
import { IPaginatedResponse, IPost } from '../../types/post';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { POSTS_QUERY_KEY } from './constants';

export const useDeletePost = () => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (id: string) => postsApi.deletePost(id),
    onSuccess: (_, deletedId: string) => {
      queryClient.removeQueries({ queryKey: [POSTS_QUERY_KEY, deletedId] });

      queryClient.setQueriesData<IPaginatedResponse<IPost>>(
        { queryKey: [POSTS_QUERY_KEY] },
        (oldData) => {
          if (!oldData?.data) return oldData;

          return {
            ...oldData,
            data: oldData.data.filter(post => post.id !== deletedId),
            total: oldData.total - 1,
          };
        }
      );

      message.success(t('notifications.deleteSuccess'));
    },
    onError: () => {
      message.error(t('notifications.deleteError'));
    },
  });
};
