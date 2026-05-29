import { getUserById, getRelativeTime } from '../data/mockData';

export default function CommentCard({ comment }) {
  const user = getUserById(comment.userId);

  return (
    <div className="glass-card rounded-xl p-5 animate-fade-in-up" id={`comment-${comment.id}`}>
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-sm font-semibold shrink-0">
          {user?.fullName?.charAt(0) || '?'}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-gray-200">
              {user?.fullName || 'Anonymous'}
            </span>
            <span className="text-xs text-gray-500">
              {getRelativeTime(comment.createdAt)}
            </span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">{comment.content}</p>
        </div>
      </div>
    </div>
  );
}
