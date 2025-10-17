import { IPost, IPaginatedResponse, IPostFilters } from '../../../types/post';
import { getStoredPosts } from '../storage';
import { API_CONFIG, delay } from '../config';

export const getPosts = async (filters?: IPostFilters): Promise<IPaginatedResponse<IPost>> => {
  await delay(API_CONFIG.DELAY_MS);

  let posts = getStoredPosts();

  if (filters?.search) {
    const searchLower = filters.search.toLowerCase();
    posts = posts.filter(
      post =>
        post.title.toLowerCase().includes(searchLower) ||
        post.author.toLowerCase().includes(searchLower)
    );
  }

  posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const page = filters?.page || 1;
  const pageSize = filters?.pageSize || 10;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  return {
    data: posts.slice(startIndex, endIndex),
    total: posts.length,
    page,
    pageSize,
  };
};

export const getPostById = async (id: string): Promise<IPost> => {
  await delay(API_CONFIG.DELAY_MS);

  const posts = getStoredPosts();
  const post = posts.find(p => p.id === id);

  if (!post) {
    throw new Error('Post not found');
  }

  return post;
};
