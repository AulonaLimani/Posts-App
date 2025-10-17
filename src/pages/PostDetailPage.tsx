import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, Typography, Tag, Space, Spin, Alert, Descriptions, Tooltip } from 'antd';
import { Button } from '../components/common';
import { ArrowLeftOutlined, EditOutlined, StarFilled } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useTranslation } from 'react-i18next';
import { usePost } from '../hooks';
import { formatDateTime } from '../utils';
import styles from './PostDetailPage.module.scss';

const { Title } = Typography;

export const PostDetailPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { data: post, isLoading, error } = usePost(id!);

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
      <Space className={styles.backActions}>
        <Button icon={<ArrowLeftOutlined />} iconSize={16} onClick={() => navigate('/')}>
          {t('actions.back')}
        </Button>
        <Button
          type="primary"
          icon={<EditOutlined />}
          iconSize={16}
          onClick={() => navigate(`/edit/${post.id}`)}
        >
          {t('actions.edit')}
        </Button>
      </Space>

      <Card className={styles.postCard}>
        {post.featured && (
          <Tooltip title={t('post.featuredTooltip')}>
            <StarFilled className={styles.featuredStar} />
          </Tooltip>
        )}
        <Space direction="vertical" size="large" className={styles.contentContainer}>
          <Title level={1} className={styles.title}>
            {post.title}
          </Title>

          <Descriptions bordered column={1}>
            <Descriptions.Item label={t('form.author')}>{post.author}</Descriptions.Item>
            <Descriptions.Item label={t('form.status')}>
              <Tag
                color={
                  post.status === 'published'
                    ? 'success'
                    : post.status === 'draft'
                    ? 'default'
                    : 'warning'
                }
              >
                {t(`status.${post.status}`)}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label={t('post.createdAt')}>
              {formatDateTime(post.createdAt)}
            </Descriptions.Item>
            {post.updatedAt && (
              <Descriptions.Item label={t('post.updatedAt')}>
                {formatDateTime(post.updatedAt)}
              </Descriptions.Item>
            )}
            <Descriptions.Item label={t('form.featured')}>
              {post.featured ? t('post.featured') : '-'}
            </Descriptions.Item>
            <Descriptions.Item label={t('form.tags')}>
              <Space wrap className={styles.tagsContainer}>
                {post.tags.map(tag => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </Space>
            </Descriptions.Item>
          </Descriptions>

          <div className={styles.bodySection}>
            <Title level={4} className={styles.sectionTitle}>
              {t('form.body')}
            </Title>
            <div className={styles.markdownContent}>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {post.body}
              </ReactMarkdown>
            </div>
          </div>
        </Space>
      </Card>
    </div>
  );
};
