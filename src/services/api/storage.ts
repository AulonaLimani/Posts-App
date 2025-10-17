import { IPost } from '../../types/post';

const STORAGE_KEY = 'posts_db';

export const getStoredPosts = (): IPost[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

export const setStoredPosts = (posts: IPost[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
    throw new Error('Failed to save posts');
  }
};
