import { IPost, IPostFormData } from '../../../types/post';
import { getStoredPosts, setStoredPosts } from '../storage';
import { API_CONFIG, delay } from '../config';

export const createPost = async (data: IPostFormData): Promise<IPost> => {
  await delay(API_CONFIG.DELAY_MS);

  const posts = getStoredPosts();
  const newPost: IPost = {
    ...data,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };

  posts.push(newPost);
  setStoredPosts(posts);

  return newPost;
};
