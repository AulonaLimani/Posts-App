import React from 'react';
import { Input } from 'antd';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useTranslation } from 'react-i18next';
import styles from './MarkdownEditor.module.scss';

const { TextArea } = Input;

interface MarkdownEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  rows?: number;
  id?: string;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value = '',
  onChange,
  placeholder,
  rows = 10,
  id,
}) => {
  const { t } = useTranslation();

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={styles.editorContainer}>
      <div className={styles.splitView}>
        <div className={styles.editorPanel}>
          <label className={styles.panelLabel} htmlFor={id}>
            {t('markdown.editor')}
          </label>
          <TextArea
            id={id}
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            rows={rows}
            size="large"
          />
        </div>

        <div className={styles.previewPanel}>
          <label className={styles.panelLabel}>
            {t('markdown.preview')}
          </label>
          <div
            className={styles.previewBox}
          >
            {value ? (
              <div className={styles.markdownContent}>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {value}
                </ReactMarkdown>
              </div>
            ) : (
              <div className={styles.emptyPreview}>
                {t('markdown.emptyPreview')}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
