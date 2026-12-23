import React from 'react';
import { BookOpen } from 'lucide-react';
import { Button } from './Button';

export function EmptyState({
  icon: Icon = BookOpen,
  title = 'Nothing on this shelf yet',
  message = 'Try adjusting your filters or explore another section of the reading room.',
  actionLabel,
  onAction,
  actionTo,
}) {
  return (
    <div className="text-center py-14 px-6 rounded-2xl border border-dashed border-[#1B3B2B]/25 bg-[#FBF8F2]/70">
      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#12281D]/10 text-[#26231E] flex items-center justify-center">
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-2xl font-semibold text-[#26231E] mb-1.5">{title}</h3>
      <p className="text-sm text-[#26231E]/80 max-w-md mx-auto mb-5">{message}</p>
      {actionLabel && (
        <Button onClick={onAction} to={actionTo} variant="primary" size="sm" showArrow>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function BookGridSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-[#FBF8F2] border border-[#1B3B2B]/12 rounded-xl p-4 animate-pulse"
        >
          <div className="w-full aspect-[3/4] rounded-lg bg-[#12281D]/12 mb-4" />
          <div className="h-3 w-20 bg-[#12281D]/12 rounded mb-2" />
          <div className="h-5 w-4/5 bg-[#12281D]/15 rounded mb-2" />
          <div className="h-3.5 w-1/2 bg-[#12281D]/10 rounded" />
        </div>
      ))}
    </div>
  );
}
