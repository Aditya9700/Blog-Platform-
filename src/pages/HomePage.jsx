import { useState, useEffect, useMemo } from 'react';
import { useBlog } from '../context/AppContext';
import { categories, getFeaturedPosts } from '../data/mockData';
import BlogCard from '../components/BlogCard';
import { BlogCardSkeleton, FeaturedSkeleton } from '../components/LoadingSpinner';
import { Search, Sparkles, ArrowRight, BookOpen, Users, TrendingUp } from 'lucide-react';

export default function HomePage() {
  const { posts } = useBlog();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const featuredPosts = useMemo(() => {
    return posts.filter((p) => p.featured);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === 'All' || post.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [posts, searchQuery, activeCategory]);

  const stats = [
    { icon: <BookOpen size={20} />, value: `${posts.length}+`, label: 'Articles' },
    { icon: <Users size={20} />, value: '3K+', label: 'Readers' },
    { icon: <TrendingUp size={20} />, value: '98%', label: 'Satisfaction' },
  ];

  return (
    <div className="relative">
      {/* Background Orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8" id="hero">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <Sparkles size={14} className="text-violet-400" />
              <span className="text-xs font-medium text-gray-300">
                Your stories deserve to be told
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-['Outfit'] leading-[1.1] mb-6">
              <span className="text-white">Discover & Share</span>
              <br />
              <span className="gradient-text">Brilliant Ideas</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              A modern platform for writers and thinkers. Explore insightful articles,
              share your perspective, and connect with a vibrant community of creators.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-12 animate-fade-in-up delay-200" id="search-bar">
            <div className="relative group">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-violet-400 transition-colors"
              />
              <input
                type="text"
                placeholder="Search articles, topics, authors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-4 rounded-2xl glass-input text-sm text-white placeholder-gray-500"
                id="search-input"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 sm:gap-12 animate-fade-in-up delay-300">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center text-violet-400 mb-1">
                  {stat.icon}
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="px-4 sm:px-6 lg:px-8 mb-12" id="category-filters">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                id={`filter-${category.toLowerCase()}`}
                className={`shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'gradient-btn text-white shadow-lg shadow-violet-500/20'
                    : 'glass text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {activeCategory === category ? <span>{category}</span> : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {activeCategory === 'All' && searchQuery === '' && (
        <section className="px-4 sm:px-6 lg:px-8 mb-16" id="featured-section">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold font-['Outfit'] text-white">
                  Featured Stories
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Hand-picked articles worth your time
                </p>
              </div>
              <ArrowRight size={20} className="text-gray-500" />
            </div>

            {isLoading ? (
              <div className="space-y-6">
                <FeaturedSkeleton />
              </div>
            ) : (
              <div className="space-y-6">
                {featuredPosts.map((post, idx) => (
                  <div
                    key={post.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${idx * 150}ms` }}
                  >
                    <BlogCard post={post} featured />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Latest Posts Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16" id="latest-section">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-['Outfit'] text-white">
                {searchQuery
                  ? `Results for "${searchQuery}"`
                  : activeCategory !== 'All'
                  ? `${activeCategory} Articles`
                  : 'Latest Articles'}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <BlogCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, idx) => (
                <div
                  key={post.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <BlogCard post={post} />
                </div>
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="text-center py-20 glass rounded-2xl" id="empty-state">
              <div className="w-16 h-16 rounded-2xl glass mx-auto mb-4 flex items-center justify-center">
                <Search size={24} className="text-gray-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-300 mb-2">
                No articles found
              </h3>
              <p className="text-sm text-gray-500 max-w-sm mx-auto">
                Try adjusting your search terms or browse a different category.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="mt-6 px-6 py-2.5 rounded-xl gradient-btn text-sm font-medium text-white"
              >
                <span>Clear Filters</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
