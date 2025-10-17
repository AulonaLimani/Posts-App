import { IPost, StatusEnum } from '../../types/post';
import { getStoredPosts, setStoredPosts } from './storage';

const SEED_POSTS: IPost[] = [
  {
    id: '1',
    title: 'Getting Started with React',
    body: `# Introduction to React

React is a **popular JavaScript library** for building user interfaces. It allows developers to create reusable components and manage application state efficiently.

## Key Features

- Component-based architecture
- Virtual DOM for optimal performance
- Declarative UI design
- Large ecosystem and community

### Example Code

\`\`\`jsx
function Welcome() {
  return <h1>Hello, React!</h1>;
}
\`\`\`

> React makes it painless to create interactive UIs. Design simple views for each state in your application.

Learn more at [react.dev](https://react.dev)`,
    author: 'John Doe',
    status: StatusEnum.PUBLISHED,
    tags: ['react', 'javascript'],
    featured: true,
    createdAt: new Date('2024-01-15').toISOString(),
  },
  {
    id: '2',
    title: 'TypeScript Best Practices',
    body: `# TypeScript Best Practices

TypeScript adds **static typing** to JavaScript, helping catch errors early and improving code quality.

## Why Use TypeScript?

1. Better IDE support with autocomplete
2. Catch errors at compile time
3. Improved code documentation
4. Enhanced refactoring capabilities

### Type Safety Example

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
}

function greetUser(user: User): string {
  return \`Hello, \${user.name}!\`;
}
\`\`\`

---

**Pro tip:** Always enable strict mode in your \`tsconfig.json\` for maximum type safety!`,
    author: 'Jane Smith',
    status: StatusEnum.ARCHIVED,
    tags: ['typescript', 'javascript'],
    featured: false,
    createdAt: new Date('2024-02-10').toISOString(),
  },
  {
    id: '3',
    title: 'Understanding React Query',
    body: `# React Query Guide

React Query is a powerful **data-fetching and state management** library that simplifies server state management in React applications.

## Benefits

- Automatic caching
- Background refetching
- Optimistic updates
- Built-in loading and error states

### Basic Usage

\`\`\`typescript
import { useQuery } from '@tanstack/react-query';

function Posts() {
  const { data, isLoading } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts
  });

  if (isLoading) return <div>Loading...</div>;

  return <PostsList posts={data} />;
}
\`\`\`

| Feature | Description |
|---------|-------------|
| Caching | Automatic data caching |
| Refetching | Smart background updates |
| Mutations | Easy data modifications |

> React Query makes server state management a breeze!`,
    author: 'John Doe',
    status: StatusEnum.DRAFT,
    tags: ['react-query', 'react'],
    featured: true,
    createdAt: new Date('2024-03-05').toISOString(),
  },
];

export const initializeSeedData = () => {
  const posts = getStoredPosts();
  if (posts.length === 0) {
    setStoredPosts(SEED_POSTS);
  }
};

initializeSeedData();
