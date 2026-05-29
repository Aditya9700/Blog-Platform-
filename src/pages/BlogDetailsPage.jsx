import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useBlog, useAuth } from '../context/AppContext';
import { getUserById, formatDate, getRelativeTime } from '../data/mockData';
import CommentCard from '../components/CommentCard';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  ArrowLeft,
  Clock,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Calendar,
  Edit3,
  Trash2,
  Send,
} from 'lucide-react';

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { posts, addComment, likePost, deletePost } = useBlog();
  const { user } = useAuth();
  const [commentText, setCommentText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [liked, setLiked] = useState(false);

  const post = posts.find((p) => p.slug === slug);
  const author = post ? getUserById(post.authorId) : null;

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 600);
    window.scrollTo(0, 0);
    return () => clearTimeout(timer);
  }, [slug]);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim() || !user) return;

    addComment(post.id, {
      userId: user.id,
      content: commentText.trim(),
    });
    setCommentText('');
  };

  const handleLike = () => {
    if (!liked) {
      likePost(post.id);
      setLiked(true);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      await deletePost(post.id);
      navigate('/');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <LoadingSpinner size="lg" text="Loading article..." />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center glass rounded-2xl p-12 max-w-md">
          <div className="w-16 h-16 rounded-2xl glass mx-auto mb-4 flex items-center justify-center">
            <MessageCircle size={24} className="text-gray-500" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Post Not Found</h2>
          <p className="text-sm text-gray-400 mb-6">
            The article you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 gradient-btn px-6 py-2.5 rounded-xl text-sm font-medium text-white"
          >
            <span className="flex items-center gap-2">
              <ArrowLeft size={16} /> Back to Home
            </span>
          </Link>
        </div>
      </div>
    );
  }

  const categoryClass = `badge-${post.category.toLowerCase()}`;
  const isAuthor = user && user.id === post.authorId;

  return (
    <div className="relative min-h-screen">
      <div className="bg-orb bg-orb-1" />

      {/* Hero / Cover */}
      <div className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-gray-950/20" />

        {/* Back Button */}
        <div className="absolute top-24 left-4 sm:left-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass text-sm text-gray-300 hover:text-white transition-all"
          >
            <ArrowLeft size={16} /> Back
          </Link>
        </div>
      </div>

      {/* Content */}
      <article className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32">
        <div className="animate-fade-in-up">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`${categoryClass} px-3 py-1 rounded-full text-xs font-medium`}>
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Clock size={12} /> {post.readTime} min read
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Calendar size={12} /> {formatDate(post.createdAt)}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-['Outfit'] text-white leading-tight mb-8">
            {post.title}
          </h1>

          {/* Author & Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-8 border-b border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-lg font-semibold">
                {author?.fullName?.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-white">{author?.fullName}</p>
                <p className="text-sm text-gray-500">{author?.bio?.substring(0, 60)}...</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleLike}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm transition-all duration-300 ${
                  liked
                    ? 'bg-red-500/15 text-red-400 border border-red-500/20'
                    : 'glass text-gray-400 hover:text-red-400'
                }`}
              >
                <Heart size={16} className={liked ? 'fill-red-400' : ''} />
                {post.likes}
              </button>
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass text-sm text-gray-400 hover:text-white transition-all">
                <Bookmark size={16} />
              </button>
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass text-sm text-gray-400 hover:text-white transition-all">
                <Share2 size={16} />
              </button>
              {isAuthor && (
                <>
                  <Link
                    to={`/edit/${post.id}`}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass text-sm text-gray-400 hover:text-violet-400 transition-all"
                  >
                    <Edit3 size={16} />
                  </Link>
                  <button
                    onClick={handleDelete}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass text-sm text-gray-400 hover:text-red-400 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-invert prose-lg max-w-none mb-16">
            {post.content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2
                    key={idx}
                    className="text-2xl font-bold font-['Outfit'] text-white mt-10 mb-4"
                  >
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.startsWith('### ')) {
                return (
                  <h3
                    key={idx}
                    className="text-xl font-bold font-['Outfit'] text-white mt-8 mb-3"
                  >
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('```')) {
                const code = paragraph.replace(/```\w*\n?/g, '');
                return (
                  <pre
                    key={idx}
                    className="glass rounded-xl p-5 overflow-x-auto my-6"
                  >
                    <code className="text-sm text-gray-300 font-mono">{code}</code>
                  </pre>
                );
              }
              if (paragraph.startsWith('- ') || paragraph.startsWith('1. ')) {
                const items = paragraph.split('\n');
                return (
                  <ul key={idx} className="space-y-2 my-4">
                    {items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                        <span>{item.replace(/^[-\d.]\s*/, '').replace(/\*\*/g, '')}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="text-gray-300 leading-relaxed mb-4">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Comments Section */}
          <section className="border-t border-white/5 pt-10" id="comments-section">
            <h3 className="text-xl font-bold font-['Outfit'] text-white mb-6 flex items-center gap-2">
              <MessageCircle size={20} className="text-violet-400" />
              Comments ({post.comments.length})
            </h3>

            {/* Add Comment */}
            {user ? (
              <form onSubmit={handleAddComment} className="mb-8" id="add-comment-form">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-sm font-semibold shrink-0">
                    {user.fullName?.charAt(0) || user.username?.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Share your thoughts..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl glass-input text-sm text-white placeholder-gray-500 resize-none"
                      id="comment-input"
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        type="submit"
                        disabled={!commentText.trim()}
                        className="flex items-center gap-2 gradient-btn px-5 py-2 rounded-xl text-sm font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
                      >
                        <span className="flex items-center gap-2">
                          <Send size={14} /> Post Comment
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            ) : (
              <div className="glass rounded-xl p-6 text-center mb-8">
                <p className="text-sm text-gray-400 mb-3">
                  Log in to join the conversation
                </p>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 gradient-btn px-5 py-2 rounded-xl text-sm font-medium text-white"
                >
                  <span>Sign In</span>
                </Link>
              </div>
            )}

            {/* Comments List */}
            {post.comments.length > 0 ? (
              <div className="space-y-4">
                {post.comments.map((comment) => (
                  <CommentCard key={comment.id} comment={comment} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 glass rounded-xl">
                <MessageCircle size={32} className="text-gray-600 mx-auto mb-3" />
                <p className="text-sm text-gray-500">
                  No comments yet. Be the first to share your thoughts!
                </p>
              </div>
            )}
          </section>
        </div>
      </article>
    </div>
  );
}
