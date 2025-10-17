import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Typography, Spin, Alert } from 'antd';
import { Button } from '../components/common';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { PostForm } from '../components/posts/PostForm';
import { usePost, useUpdatePost } from '../hooks';
import { IPostFormData } from '../types/post';
import styles from './EditPostPage.module.scss';

const { Title } = Typography;

export const EditPostPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { data: post, isLoading, error } = usePost(id!);
  const updatePostMutation = useUpdatePost();

  const handleSubmit = (values: IPostFormData) => {
    if (id) {
      updatePostMutation.mutate(
        { id, data: values },
        {
          onSuccess: () => {
            navigate('/');
          },
        }
      );
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <Spin size="large" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <Alert
        message={t('posts.loadingError')}
        description={t('posts.notFound')}
        type="error"
        showIcon
      />
    );
  }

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
        {t('posts.edit')}
      </Title>
      <PostForm
        initialValues={post}
        onSubmit={handleSubmit}
        loading={updatePostMutation.isPending}
        submitText={updatePostMutation.isPending ? t('form.updating') : t('form.save')}
        onCancel={() => navigate('/')}
      />
    </div>
  );
};
