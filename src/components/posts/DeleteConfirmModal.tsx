import React from 'react';
import { Modal } from 'antd';
import { useTranslation } from 'react-i18next';

interface DeleteConfirmModalProps {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  visible,
  onConfirm,
  onCancel,
  loading = false,
}) => {
  const { t } = useTranslation();

  return (
    <Modal
      title={t('posts.deleteTitle')}
      open={visible}
      onOk={onConfirm}
      onCancel={onCancel}
      okText={t('actions.confirm')}
      cancelText={t('form.cancel')}
      confirmLoading={loading}
      okButtonProps={{ danger: true }}
    >
      <p>{t('posts.deleteConfirm')}</p>
    </Modal>
  );
};
