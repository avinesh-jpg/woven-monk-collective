import { BlogPost, BlogFormData } from '@/types/blog';

const API_URL = ''; // Empty means same domain

// Helper function to generate slug
const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Helper function to generate ID
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const blogStorage = {
  // Get all posts from server
  async getAllPosts(): Promise<BlogPost[]> {
    try {
      const response = await fetch(`${API_URL}/get-posts.php`);
      const posts = await response.json();
      return Array.isArray(posts) ? posts : [];
    } catch (error) {
      console.error('Failed to load posts:', error);
      return [];
    }
  },

  // Get only published posts
  async getPublishedPosts(): Promise<BlogPost[]> {
    const posts = await this.getAllPosts();
    return posts.filter((p) => p.status === 'published');
  },

  // Get posts for admin (all posts)
  async getAdminPosts(): Promise<BlogPost[]> {
    return this.getAllPosts();
  },

  // Get post by slug
  async getPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const posts = await this.getAllPosts();
    return posts.find((p) => p.slug === slug);
  },

  // Get post by ID
  async getPostById(id: string): Promise<BlogPost | undefined> {
    const posts = await this.getAllPosts();
    return posts.find((p) => p.id === id);
  },

  // Create new post
  async createPost(data: BlogFormData): Promise<void> {
    const slug = data.slug || generateSlug(data.title);
    const newPost: BlogPost = {
      id: generateId(),
      title: data.title,
      slug: slug,
      excerpt: data.excerpt,
      content: data.content,
      featuredImage: data.featuredImage,
      author: data.author,
      status: data.status,
      tags: data.tags.split(',').map(t => t.trim().toLowerCase()).filter(t => t),
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await fetch(`${API_URL}/save-post.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost),
      });
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  },

  // Update existing post
  async updatePost(id: string, data: BlogFormData): Promise<void> {
    const existingPost = await this.getPostById(id);
    if (!existingPost) return;

    const updatedPost: BlogPost = {
      ...existingPost,
      title: data.title,
      slug: data.slug || generateSlug(data.title),
      excerpt: data.excerpt,
      content: data.content,
      featuredImage: data.featuredImage,
      author: data.author,
      status: data.status,
      tags: data.tags.split(',').map(t => t.trim().toLowerCase()).filter(t => t),
      updatedAt: new Date().toISOString(),
    };

    try {
      await fetch(`${API_URL}/save-post.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPost),
      });
    } catch (error) {
      console.error('Failed to update post:', error);
    }
  },

  // Delete post
  async deletePost(id: string): Promise<void> {
    try {
      await fetch(`${API_URL}/delete-post.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
    } catch (error) {
      console.error('Failed to delete post:', error);
    }
  },
};