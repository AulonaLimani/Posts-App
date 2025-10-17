import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Table, Input, Tag, Space, Spin, Alert, Typography, Tooltip } from 'antd';
import { Button } from '../common';
import { EyeOutlined, EditOutlined, DeleteOutlined, StarFilled } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { useDebounce } from 'use-debounce';
import { usePosts, useDeletePost } from '../../hooks';
import { IPost } from '../../types/post';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import { formatDate } from '../../utils';
import styles from './PostsList.module.scss';

const { Search } = Input;
const { Title } = Typography;

export const PostsList: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm] = useDebounce(searchTerm, 500);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [postToDelete, setPostToDelete] = useState<string | null>(null);

  const { data, isLoading, error } = usePosts({
    page: currentPage,
    pageSize,
    search: debouncedSearchTerm,
  });

  const deletePostMutation = useDeletePost();

  const handleDelete = (id: string) => {
    setPostToDelete(id);
    setDeleteModalVisible(true);
  };

  const confirmDelete = () => {
    if (postToDelete) {
      deletePostMutation.mutate(postToDelete, {
        onSuccess: () => {
          setDeleteModalVisible(false);
          setPostToDelete(null);
          if(data?.data.length && (data?.data.length - 1 ) === 0 && currentPage > 1){
            setCurrentPage(currentPage - 1)
          }
        },
      });
    } 
  };

  const columns = [
    {
      title: t('form.title'),
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: IPost) => (
        <div className={styles.titleCell}>
          <span className={styles.titleText}>{text}</span>
          {record.featured && (
            <Tooltip title={t('post.featuredTooltip')}>
              <StarFilled className={styles.featuredStar} />
            </Tooltip>
          )}
        </div>
      ),
    },
    {
      title: t('form.author'),
      dataIndex: 'author',
      key: 'author',
    },
    {
      title: t('form.status'),
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colors = {
          draft: 'default',
          published: 'success',
          archived: 'warning',
        };
        return <Tag color={colors[status as keyof typeof colors]}>{t(`status.${status}`)}</Tag>;
      },
    },
    {
      title: t('form.tags'),
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) => (
        <div className={styles.tagsContainer}>
          {tags.slice(0, 3).map(tag => (
            <Tag key={tag}>{tag}</Tag>
          ))}
          {tags.length > 3 && <Tag>+{tags.length - 3}</Tag>}
        </div>
      ),
    },
    {
      title: t('post.createdAt'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => formatDate(date),
    },
    {
      title: t('post.updatedAt'),
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      render: (date: string) => date ? formatDate(date) : '-',
    },
    {
      key: 'actions',
      fixed: 'right' as const,
      width: 150,
      render: (_: unknown, record: IPost) => (
        <Space size="small" className={styles.actionsCell}>
          <Button
            type="text"
            icon={<EyeOutlined />}
            iconSize={16}
            onClick={() => navigate(`/post/${record.id}`)}
            tooltip={t('actions.view')}
          />
          <Button
            type="text"
            icon={<EditOutlined />}
            iconSize={16}
            onClick={() => navigate(`/edit/${record.id}`)}
            tooltip={t('actions.edit')}
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            iconSize={16}
            onClick={() => handleDelete(record.id)}
            tooltip={t('actions.delete')}
          />
        </Space>
      ),
    },
  ];

  if (error) {
    return (
      <Alert
        message={t('posts.loadingError')}
        description={(error as Error).message}
        type="error"
        showIcon
      />
    );
  }

  return (
    <>
      <Card>
        <Space direction="vertical" size="large" className={styles.container}>
          <div className={styles.header}>
            <Title level={2} className={styles.title}>
              {t('posts.list')}
            </Title>
            <Search
              placeholder={t('posts.search')}
              allowClear
              value={searchTerm}
              onChange={e => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className={styles.searchBar}
              size="large"
            />
          </div>

          <Spin spinning={isLoading}>
            <Table
              columns={columns}
              dataSource={data?.data || []}
              rowKey="id"
              onRow={(record) => ({
                onClick: (e) => {
                  const target = e.target as HTMLElement;
                  if (!target.closest('button')) {
                    navigate(`/post/${record.id}`);
                  }
                },
                style: { cursor: 'pointer' },
              })}
              pagination={{
                current: currentPage,
                pageSize,
                total: data?.total || 0,
                showSizeChanger: true,
                showTotal: (total) => t('posts.totalItems', { total }),
                onChange: (page, size) => {
                  setCurrentPage(page);
                  setPageSize(size);
                },
              }}
              scroll={{ x: 800 }}
              locale={{ emptyText: t('posts.noData') }}
            />
          </Spin>
        </Space>
      </Card>

      <DeleteConfirmModal
        visible={deleteModalVisible}
        onConfirm={confirmDelete}
        onCancel={() => {
          setDeleteModalVisible(false);
          setPostToDelete(null);
        }}
        loading={deletePostMutation.isPending}
      />
    </>
  );
};
