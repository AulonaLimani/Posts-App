import { IPost, IPostFormData } from '../../../types/post';
import { getStoredPosts, setStoredPosts } from '../storage';
import { API_CONFIG, delay } from '../config';

export const updatePost = async (id: string, data: IPostFormData): Promise<IPost> => {
  await delay(API_CONFIG.DELAY_MS);

  const posts = getStoredPosts();
  const index = posts.findIndex(post => post.id === id);

  if (index === -1) {
    throw new Error('Post not found');
  }

  const updatedPost: IPost = {
    ...posts[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };

  posts[index] = updatedPost;
  setStoredPosts(posts);

  return updatedPost;
};
