import React, { useState } from 'react';
import { Layout, Menu, Select, Space, Typography, Drawer } from 'antd';
import { Button } from '../common';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { FileTextOutlined, PlusOutlined, MoonOutlined, SunOutlined, MenuOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { useTheme, Theme } from '../../contexts/ThemeContext';
import styles from './AppLayout.module.scss';

const { Header, Content } = Layout;
const { Title } = Typography;

export const AppLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const menuItems = [
    {
      key: '/',
      icon: <FileTextOutlined size={18} />,
      label: t('nav.posts'),
      onClick: () => {
        navigate('/');
        setDrawerOpen(false);
      },
    },
    {
      key: '/create',
      icon: <PlusOutlined size={18} />,
      label: t('nav.createPost'),
      onClick: () => {
        navigate('/create');
        setDrawerOpen(false);
      },
    },
  ];

  const handleLanguageChange = (value: string) => {
    i18n.changeLanguage(value);
    localStorage.setItem('language', value);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header className={`${styles.header} ${theme === Theme.DARK ? styles.dark : styles.light}`}>
        <div className={styles.headerContent}>
          <Title level={4} className={`${styles.title} ${theme === Theme.DARK ? styles.dark : styles.light}`}>
            {t('app.title')}
          </Title>
          <Menu
            mode="horizontal"
            selectedKeys={[location.pathname]}
            items={menuItems}
            className={`${styles.menu} ${styles.desktopMenu}`}
          />
        </div>
        <Space className={styles.headerActions}>
          <Select
            value={i18n.language}
            onChange={handleLanguageChange}
            className={styles.languageSelect}
            options={[
              { value: 'en', label: t('language.en') },
              { value: 'es', label: t('language.es') },
              { value: 'fr', label: t('language.fr') },
            ]}
          />
          <Button
            type="text"
            icon={theme === Theme.DARK ? <SunOutlined /> : <MoonOutlined />}
            iconSize={18}
            onClick={toggleTheme}
            tooltip={t('theme.toggle')}
            className={styles.themeButton}
          />
          <Button
            type="text"
            icon={<MenuOutlined />}
            iconSize={20}
            onClick={() => setDrawerOpen(true)}
            className={styles.mobileMenuButton}
          />
        </Space>
      </Header>

      <Drawer
        title={t('app.title')}
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        className={styles.mobileDrawer}
      >
        <Menu
          mode="vertical"
          selectedKeys={[location.pathname]}
          items={menuItems}
          className={styles.drawerMenu}
        />
      </Drawer>

      <Content className={styles.content}>
        <Outlet />
      </Content>
    </Layout>
  );
};
