import React, { useEffect, useState } from 'react';
import { Form, Input, Select, Switch, Card, Space, Tag } from 'antd';
import { Button } from '../common';
import { PlusOutlined, CloseOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { IPost, IPostFormData } from '../../types/post';
import { MarkdownEditor } from './MarkdownEditor';
import styles from './PostForm.module.scss';

interface PostFormProps {
  initialValues?: IPost;
  onSubmit: (values: IPostFormData) => void;
  loading?: boolean;
  submitText?: string;
  onCancel?: () => void;
}

export const PostForm: React.FC<PostFormProps> = ({
  initialValues,
  onSubmit,
  loading = false,
  submitText,
  onCancel,
}) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        ...initialValues,
      });
      setTags(initialValues.tags || []);
    }
  }, [initialValues, form]);

  const handleAddTag = () => {
    const trimmedTag = tagInput.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSubmit = (values: any) => {
    const formData: IPostFormData = {
      ...values,
      tags,
    };
    onSubmit(formData);
  };

  return (
    <Card>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          status: 'draft',
          featured: false,
        }}
        className={styles.formContainer}
      >
        <Form.Item
          name="title"
          label={t('form.title')}
          rules={[
            { required: true, message: t('validation.titleRequired') },
            { min: 3, message: t('validation.titleMin') },
            { max: 200, message: t('validation.titleMax') },
          ]}
        >
          <Input placeholder={t('form.titlePlaceholder')} size="large" />
        </Form.Item>

        <Form.Item
          name="body"
          label={t('form.body')}
          rules={[
            { required: true, message: t('validation.bodyRequired') },
            { min: 10, message: t('validation.bodyMin') },
          ]}
        >
          <MarkdownEditor
            id="body"
            placeholder={t('form.bodyPlaceholder')}
            rows={12}
          />
        </Form.Item>

        <Form.Item
          name="author"
          label={t('form.author')}
          rules={[
            { required: true, message: t('validation.authorRequired') },
            { min: 2, message: t('validation.authorMin') },
            { max: 100, message: t('validation.authorMax') },
          ]}
        >
          <Input placeholder={t('form.authorPlaceholder')} size="large" />
        </Form.Item>

        <Form.Item
          name="status"
          label={t('form.status')}
          rules={[
            { required: true, message: t('validation.statusRequired') },
          ]}
        >
          <Select
            placeholder={t('form.statusPlaceholder')}
            size="large"
            options={[
              { value: 'draft', label: t('status.draft') },
              { value: 'published', label: t('status.published') },
              { value: 'archived', label: t('status.archived') },
            ]}
          />
        </Form.Item>

        <Form.Item label={t('form.tags')}>
          <Space.Compact style={{ width: '100%' }}>
            <Input
              placeholder={t('form.tagsPlaceholder')}
              size="large"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onPressEnter={(e) => {
                e.preventDefault();
                handleAddTag();
              }}
            />
            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              onClick={handleAddTag}
            />
          </Space.Compact>
          {tags.length > 0 && (
            <Space wrap style={{ marginTop: 12 }}>
              {tags.map(tag => (
                <Tag
                  key={tag}
                  closable
                  closeIcon={<CloseOutlined />}
                  onClose={() => handleRemoveTag(tag)}
                >
                  {tag}
                </Tag>
              ))}
            </Space>
          )}
        </Form.Item>

        <Form.Item name="featured" label={t('form.featured')} valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item>
          <Space className={styles.submitActions}>
            <Button type="primary" htmlType="submit" loading={loading} size="large">
              {submitText || t('form.submit')}
            </Button>
            {onCancel && (
              <Button onClick={onCancel} size="large">
                {t('form.cancel')}
              </Button>
            )}
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};
