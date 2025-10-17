import { getPosts as getPostsFn, getPostById as getPostByIdFn } from './getPosts';
import { createPost as createPostFn } from './createPost';
import { updatePost as updatePostFn } from './updatePost';
import { deletePost as deletePostFn } from './deletePost';

export { getPostsFn as getPosts, getPostByIdFn as getPostById };
export { createPostFn as createPost };
export { updatePostFn as updatePost };
export { deletePostFn as deletePost };

export const postsApi = {
  getPosts: getPostsFn,
  getPostById: getPostByIdFn,
  createPost: createPostFn,
  updatePost: updatePostFn,
  deletePost: deletePostFn,
};
