import React from 'react';

const PostCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden flex flex-col animate-pulse">
      <div className="p-4 flex flex-col flex-grow">
        {/* Header Skeleton */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-slate-300 dark:bg-slate-600 rounded-full"></div>
            <div className="h-4 w-20 bg-slate-300 dark:bg-slate-600 rounded"></div>
          </div>
        </div>

        {/* Variations Skeleton */}
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-3 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between items-center">
                <div className="h-4 w-24 bg-slate-300 dark:bg-slate-600 rounded"></div>
                <div className="h-6 w-16 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-slate-300 dark:bg-slate-600 rounded"></div>
                <div className="h-3 bg-slate-300 dark:bg-slate-600 rounded w-5/6"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostCardSkeleton;