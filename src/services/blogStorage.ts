// src/services/blogStorage.ts
import { BlogPost } from '@/types/blog';

const STORAGE_KEY = 'wovenmonk_blog_posts';

class BlogStorage {
  private posts: BlogPost[] = [];

  constructor() {
    this.loadPosts();
  }

  private loadPosts() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      this.posts = JSON.parse(stored);
    } else {
      // Add sample blog posts
      this.posts = [
        {
          id: '1',
          title: 'The Future of Sustainable Fashion Manufacturing',
          slug: 'future-of-sustainable-fashion-manufacturing',
          excerpt: 'Discover how ethical manufacturing practices are shaping the future of the fashion industry and why sustainability matters more than ever.',
          content: `# The Future of Sustainable Fashion Manufacturing

The fashion industry is at a crossroads. With increasing awareness about environmental impact, sustainable manufacturing has become not just a trend, but a necessity.

## Why Sustainability Matters

Traditional fashion manufacturing has been one of the largest contributors to global pollution. From water usage to chemical runoff, the environmental toll has been significant. But change is happening.

## Our Approach at WovenMonk

At WovenMonk, we believe that premium quality and environmental responsibility can coexist. Here's how:

- **Organic Materials**: We prioritize organic cotton and sustainable fibers
- **Water Conservation**: Our facilities use advanced water recycling systems
- **Ethical Labor**: Fair wages and safe working conditions for all workers

## The Road Ahead

The future of fashion lies in transparency, traceability, and ethical practices. Brands that embrace these values will lead the industry forward.`,
          featuredImage: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666',
          author: 'Kavita',
          publishedAt: '2024-03-15T10:00:00Z',
          updatedAt: '2024-03-15T10:00:00Z',
          status: 'published',
          tags: ['sustainability', 'manufacturing', 'ethics']
        },
        {
          id: '2',
          title: 'Understanding Woven Fabrics: A Comprehensive Guide',
          slug: 'understanding-woven-fabrics-guide',
          excerpt: 'From cotton to linen, learn about different types of woven fabrics and their applications in garment manufacturing.',
          content: `# Understanding Woven Fabrics: A Comprehensive Guide

Woven fabrics are the backbone of quality garment manufacturing. Understanding their characteristics is crucial for brands looking to create exceptional products.

## Types of Woven Fabrics

### Cotton Poplin
Lightweight and crisp, perfect for shirts and summer dresses.

### Twill
Characterized by diagonal lines, durable and wrinkle-resistant.

### Linen
Breathable and eco-friendly, ideal for warm-weather garments.

## Choosing the Right Fabric

Consider these factors:
- **End Use**: What garment are you creating?
- **Season**: Summer vs. winter collections
- **Care Requirements**: Easy care vs. delicate handling

## Quality Indicators

High-quality woven fabrics should have:
- Consistent thread count
- Even weave structure
- Minimal defects
- Proper finishing

Partner with WovenMonk for expert guidance in fabric selection and manufacturing.`,
          featuredImage: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475',
          author: 'Kavita',
          publishedAt: '2024-03-10T10:00:00Z',
          updatedAt: '2024-03-10T10:00:00Z',
          status: 'published',
          tags: ['fabrics', 'education', 'quality']
        }
      ];
      this.savePosts();
    }
  }

  private savePosts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.posts));
  }

  getAllPosts(): BlogPost[] {
    return this.posts.filter(post => post.status === 'published').sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }

  getPostBySlug(slug: string): BlogPost | undefined {
    return this.posts.find(post => post.slug === slug && post.status === 'published');
  }

  getAdminPosts(): BlogPost[] {
    return this.posts.sort((a, b) => 
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  createPost(post: Omit<BlogPost, 'id' | 'publishedAt' | 'updatedAt'>): BlogPost {
    const newPost: BlogPost = {
      ...post,
      id: Date.now().toString(),
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.posts.push(newPost);
    this.savePosts();
    return newPost;
  }

  updatePost(id: string, updates: Partial<BlogPost>): BlogPost | null {
    const index = this.posts.findIndex(post => post.id === id);
    if (index === -1) return null;
    
    this.posts[index] = {
      ...this.posts[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.savePosts();
    return this.posts[index];
  }

  deletePost(id: string): boolean {
    const initialLength = this.posts.length;
    this.posts = this.posts.filter(post => post.id !== id);
    this.savePosts();
    return this.posts.length !== initialLength;
  }

  getPostById(id: string): BlogPost | undefined {
    return this.posts.find(post => post.id === id);
  }
}

export const blogStorage = new BlogStorage();