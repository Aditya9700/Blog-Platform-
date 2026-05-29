import { Link } from 'react-router-dom';
import { getUserById, formatDate } from '../data/mockData';
import { Clock, Heart, MessageCircle, ArrowUpRight } from 'lucide-react';

export default function BlogCard({ post, featured = false }) {
  const author = getUserById(post.authorId);
  const categoryClass = `badge-${post.category.toLowerCase()}`;

  if (featured) {
    return (
      <Link
        to={`/blog/${post.slug}`}
        id={`blog-card-${post.id}`}
        className="group block glass-card rounded-2xl overflow-hidden"
      >
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative h-64 md:h-full overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950/60 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className={`${categoryClass} px-3 py-1 rounded-full text-xs font-medium`}>
                {post.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-violet-400 font-semibold uppercase tracking-wider">
                Featured
              </span>
              <span className="w-1 h-1 rounded-full bg-gray-600" />
              <span className="text-xs text-gray-500">{post.readTime} min read</span>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-white mb-3 leading-tight group-hover:text-violet-300 transition-colors duration-300">
              {post.title}
            </h2>

            <p className="text-sm text-gray-400 mb-6 leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-xs font-semibold">
                  {author?.fullName?.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-300">{author?.fullName}</p>
                  <p className="text-xs text-gray-500">{formatDate(post.createdAt)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-500 text-xs">
                <span className="flex items-center gap-1">
                  <Heart size={14} />
                  {post.likes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle size={14} />
                  {post.comments.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/blog/${post.slug}`}
      id={`blog-card-${post.id}`}
      className="group block glass-card rounded-2xl overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />
        <div className="absolute top-3 left-3">
          <span className={`${categoryClass} px-2.5 py-1 rounded-full text-xs font-medium`}>
            {post.category}
          </span>
        </div>
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="w-8 h-8 rounded-full bg-violet-500/80 backdrop-blur-sm flex items-center justify-center">
            <ArrowUpRight size={16} className="text-white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Clock size={12} className="text-gray-500" />
          <span className="text-xs text-gray-500">{post.readTime} min read</span>
          <span className="w-1 h-1 rounded-full bg-gray-600" />
          <span className="text-xs text-gray-500">{formatDate(post.createdAt)}</span>
        </div>

        <h3 className="text-lg font-bold text-white mb-2 leading-snug line-clamp-2 group-hover:text-violet-300 transition-colors duration-300">
          {post.title}
        </h3>

        <p className="text-sm text-gray-400 mb-4 leading-relaxed line-clamp-2">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-[10px] font-semibold">
              {author?.fullName?.charAt(0)}
            </div>
            <span className="text-xs text-gray-400">{author?.fullName}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-500 text-xs">
            <span className="flex items-center gap-1">
              <Heart size={12} />
              {post.likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={12} />
              {post.comments.length}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
