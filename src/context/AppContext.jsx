import { createContext, useContext, useState, useCallback } from 'react';
import { mockUsers, mockPosts as initialPosts } from '../data/mockData';

const AuthContext = createContext(null);
const BlogContext = createContext(null);

// ===== Auth Provider =====
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const foundUser = mockUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      const { password: _, ...safeUser } = foundUser;
      setUser(safeUser);
      setIsLoading(false);
      return { success: true };
    }

    setIsLoading(false);
    return { success: false, error: 'Invalid email or password' };
  }, []);

  const demoLogin = useCallback(async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    const demoUser = mockUsers[0];
    const { password: _, ...safeUser } = demoUser;
    setUser(safeUser);
    setIsLoading(false);
    return { success: true };
  }, []);

  const register = useCallback(async (username, email, password) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const existingUser = mockUsers.find(
      (u) => u.email === email || u.username === username
    );

    if (existingUser) {
      setIsLoading(false);
      return { success: false, error: 'User already exists' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      username,
      email,
      fullName: username,
      avatar: null,
      bio: '',
      joinedDate: new Date().toISOString().split('T')[0],
    };

    setUser(newUser);
    setIsLoading(false);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateProfile = useCallback((updates) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, demoLogin, register, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ===== Blog Provider =====
export function BlogProvider({ children }) {
  const [posts, setPosts] = useState(initialPosts);
  const [isLoading, setIsLoading] = useState(false);

  const createPost = useCallback(async (postData) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));

    const newPost = {
      id: `post-${Date.now()}`,
      slug: postData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, ''),
      excerpt: postData.content.substring(0, 150) + '...',
      featured: false,
      readTime: Math.max(1, Math.ceil(postData.content.split(/\s+/).length / 200)),
      likes: 0,
      createdAt: new Date().toISOString(),
      comments: [],
      coverImage: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=800&q=80',
      ...postData,
    };

    setPosts((prev) => [newPost, ...prev]);
    setIsLoading(false);
    return newPost;
  }, []);

  const updatePost = useCallback(async (postId, updates) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              ...updates,
              slug: updates.title
                ? updates.title
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/(^-|-$)/g, '')
                : post.slug,
            }
          : post
      )
    );
    setIsLoading(false);
  }, []);

  const deletePost = useCallback(async (postId) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    setPosts((prev) => prev.filter((post) => post.id !== postId));
    setIsLoading(false);
  }, []);

  const addComment = useCallback((postId, comment) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: `comment-${Date.now()}`,
                  createdAt: new Date().toISOString(),
                  ...comment,
                },
              ],
            }
          : post
      )
    );
  }, []);

  const likePost = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  }, []);

  return (
    <BlogContext.Provider
      value={{ posts, isLoading, createPost, updatePost, deletePost, addComment, likePost }}
    >
      {children}
    </BlogContext.Provider>
  );
}

// ===== Custom Hooks =====
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function useBlog() {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
}
