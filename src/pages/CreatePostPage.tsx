import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Typography } from 'antd';
import { Button } from '../components/common';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { PostForm } from '../components/posts/PostForm';
import { useCreatePost } from '../hooks';
import { IPostFormData } from '../types/post';
import styles from './CreatePostPage.module.scss';

const { Title } = Typography;

export const CreatePostPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const createPostMutation = useCreatePost();

  const handleSubmit = (values: IPostFormData) => {
    createPostMutation.mutate(values, {
      onSuccess: () => {
        navigate('/');
      },
    });
  };

  return (
    <div className={styles.pageContainer}>
      <Button
        icon={<ArrowLeftOutlined />}
        iconSize={16}
        onClick={() => navigate('/')}
        className={styles.backButton}
      >
        {t('actions.back')}
      </Button>
      <Title level={2} className={styles.pageTitle}>
        {t('posts.create')}
      </Title>
      <PostForm
        onSubmit={handleSubmit}
        loading={createPostMutation.isPending}
        submitText={createPostMutation.isPending ? t('form.creating') : t('form.submit')}
        onCancel={() => navigate('/')}
      />
    </div>
  );
};
