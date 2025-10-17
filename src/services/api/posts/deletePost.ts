import { getStoredPosts, setStoredPosts } from '../storage';
import { API_CONFIG, delay } from '../config';

export const deletePost = async (id: string): Promise<void> => {
  await delay(API_CONFIG.DELAY_MS);

  const posts = getStoredPosts();
  const filteredPosts = posts.filter(p => p.id !== id);

  if (filteredPosts.length === posts.length) {
    throw new Error('Post not found');
  }

  setStoredPosts(filteredPosts);
};