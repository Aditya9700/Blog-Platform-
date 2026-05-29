import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, useBlog } from '../context/AppContext';
import BlogCard from '../components/BlogCard';
import { formatDate } from '../data/mockData';
import {
  Calendar,
  Mail,
  Edit3,
  PenSquare,
  BookOpen,
  Heart,
  MessageCircle,
} from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const { posts } = useBlog();

  const userPosts = useMemo(
    () => posts.filter((p) => p.authorId === user?.id),
    [posts, user]
  );

  const stats = useMemo(() => {
    const totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);
    const totalComments = userPosts.reduce((sum, p) => sum + p.comments.length, 0);
    return { totalLikes, totalComments, totalPosts: userPosts.length };
  }, [userPosts]);

  if (!user) return null;

  return (
    <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      <div className="max-w-5xl mx-auto">
        {/* Profile Header */}
        <div className="glass-strong rounded-2xl p-8 mb-8 animate-fade-in-up" id="profile-card">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-violet-500/20">
                {user.fullName?.charAt(0) || user.username?.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-500 border-2 border-gray-950" />
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-bold font-['Outfit'] text-white mb-1">
                {user.fullName || user.username}
              </h1>
              <p className="text-sm text-violet-400 mb-3">@{user.username}</p>

              {user.bio && (
                <p className="text-sm text-gray-400 mb-4 max-w-lg leading-relaxed">
                  {user.bio}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Mail size={12} /> {user.email}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={12} /> Joined {formatDate(user.joinedDate)}
                </span>
              </div>
            </div>

            {/* Actions */}
            <Link
              to="/create"
              className="flex items-center gap-2 gradient-btn px-5 py-2.5 rounded-xl text-sm font-medium text-white shrink-0"
            >
              <span className="flex items-center gap-2">
                <PenSquare size={16} /> New Post
              </span>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/5">
            <div className="text-center">
              <div className="flex items-center justify-center text-violet-400 mb-1">
                <BookOpen size={18} />
              </div>
              <p className="text-xl font-bold text-white">{stats.totalPosts}</p>
              <p className="text-xs text-gray-500">Posts</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center text-red-400 mb-1">
                <Heart size={18} />
              </div>
              <p className="text-xl font-bold text-white">{stats.totalLikes}</p>
              <p className="text-xs text-gray-500">Likes</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center text-cyan-400 mb-1">
                <MessageCircle size={18} />
              </div>
              <p className="text-xl font-bold text-white">{stats.totalComments}</p>
              <p className="text-xs text-gray-500">Comments</p>
            </div>
          </div>
        </div>

        {/* User's Posts */}
        <div className="animate-fade-in-up delay-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold font-['Outfit'] text-white">
              Your Articles
            </h2>
            <span className="text-sm text-gray-500">
              {userPosts.length} article{userPosts.length !== 1 ? 's' : ''}
            </span>
          </div>

          {userPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userPosts.map((post, idx) => (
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
            <div className="text-center py-16 glass rounded-2xl" id="no-posts-state">
              <div className="w-16 h-16 rounded-2xl glass mx-auto mb-4 flex items-center justify-center">
                <Edit3 size={24} className="text-gray-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-300 mb-2">
                No articles yet
              </h3>
              <p className="text-sm text-gray-500 max-w-sm mx-auto mb-6">
                Start sharing your thoughts and ideas with the world.
              </p>
              <Link
                to="/create"
                className="inline-flex items-center gap-2 gradient-btn px-6 py-2.5 rounded-xl text-sm font-medium text-white"
              >
                <span className="flex items-center gap-2">
                  <PenSquare size={16} /> Write Your First Post
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
