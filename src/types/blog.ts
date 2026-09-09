// src/types/blog.ts
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  status: 'draft' | 'published';
  tags: string[];
}

export interface BlogFormData {
  title: string;
  slug?: string;  // Add this line - makes slug optional
  excerpt: string;
  content: string;
  featuredImage: string;
  author: string;
  tags: string;
  status: 'draft' | 'published';
}