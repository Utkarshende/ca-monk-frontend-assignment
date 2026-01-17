import { Blog } from "@/types/blog";

const BASE_URL = 'http://localhost:3001';

export const api = {
  getBlogs: async (): Promise<Blog[]> => {
    const res = await fetch(`${BASE_URL}/blogs`);
    if (!res.ok) throw new Error("Failed to fetch blogs");
    return res.json();
  },

  getBlogById: async (id: number): Promise<Blog> => {
    const res = await fetch(`${BASE_URL}/blogs/${id}`);
    if (!res.ok) throw new Error("Blog not found");
    return res.json();
  },

  createBlog: async (blog: Omit<Blog, 'id'>): Promise<Blog> => {
    const res = await fetch(`${BASE_URL}/blogs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...blog, date: new Date().toISOString() }),
    });
    return res.json();
  }
};