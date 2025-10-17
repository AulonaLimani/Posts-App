export enum StatusEnum {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

export interface IPost {
  id: string;
  title: string;
  body: string;
  author: string;
  status: StatusEnum;
  tags: string[];
  featured: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface IPostFormData {
  title: string;
  body: string;
  author: string;
  status: StatusEnum;
  tags: string[];
  featured: boolean;
}

export interface IPaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface IPostFilters {
  search?: string;
  page?: number;
  pageSize?: number;
}
