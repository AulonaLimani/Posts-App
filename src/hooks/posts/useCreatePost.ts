import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsApi } from '../../services/api';
import { IPost, IPostFormData, IPaginatedResponse } from '../../types/post';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { POSTS_QUERY_KEY } from './constants';

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: IPostFormData) => postsApi.createPost(data),
    onSuccess: (newPost: IPost) => {
      queryClient.setQueriesData<IPaginatedResponse<IPost>>(
        { queryKey: [POSTS_QUERY_KEY]},
        (oldData) => {
          if (!oldData?.data) return oldData;

          return {
            ...oldData,
            data: [newPost, ...oldData.data],
            total: oldData.total + 1,
          };
        }
      );

      message.success(t('notifications.createSuccess'));
    },
    onError: () => {
      message.error(t('notifications.createError'));
    },
  });
};
