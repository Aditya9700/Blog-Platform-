export default function LoadingSpinner({ size = 'md', text = '' }) {
  const sizeMap = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3" role="status">
      <div className="relative">
        <div
          className={`${sizeMap[size]} rounded-full border-2 border-violet-500/20 border-t-violet-500 animate-spin`}
        />
        <div
          className={`absolute inset-0 ${sizeMap[size]} rounded-full border-2 border-cyan-500/20 border-b-cyan-500 animate-spin`}
          style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}
        />
      </div>
      {text && (
        <p className="text-sm text-gray-400 animate-pulse">{text}</p>
      )}
    </div>
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="h-48 skeleton" />
      <div className="p-5 space-y-3">
        <div className="flex items-center gap-2">
          <div className="h-3 w-16 skeleton" />
          <div className="h-3 w-20 skeleton" />
        </div>
        <div className="h-5 w-full skeleton" />
        <div className="h-5 w-3/4 skeleton" />
        <div className="h-4 w-full skeleton" />
        <div className="h-4 w-2/3 skeleton" />
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full skeleton" />
            <div className="h-3 w-20 skeleton" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-10 skeleton" />
            <div className="h-3 w-10 skeleton" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturedSkeleton() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="grid md:grid-cols-2 gap-0">
        <div className="h-64 md:h-80 skeleton" />
        <div className="p-8 space-y-4">
          <div className="h-3 w-32 skeleton" />
          <div className="h-6 w-full skeleton" />
          <div className="h-6 w-3/4 skeleton" />
          <div className="h-4 w-full skeleton" />
          <div className="h-4 w-full skeleton" />
          <div className="h-4 w-2/3 skeleton" />
          <div className="flex items-center gap-3 pt-4">
            <div className="w-8 h-8 rounded-full skeleton" />
            <div className="space-y-1">
              <div className="h-3 w-24 skeleton" />
              <div className="h-3 w-16 skeleton" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
