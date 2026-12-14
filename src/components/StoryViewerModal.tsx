import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { AngelStory, CuratorProfile } from '../types';
import { AvatarView } from './AvatarView';
import { PostMediaDisplay, VerifiedAngelBadge } from './TenshiArtworks';

export function StoryViewerModal({
  stories,
  activeStoryId,
  curators,
  onSelectStory,
  onClose,
  onOpenPost,
}: {
  stories: AngelStory[];
  activeStoryId: string | null;
  curators: CuratorProfile[];
  onSelectStory: (id: string) => void;
  onClose: () => void;
  onOpenPost: (postId: string) => void;
}) {
  const currentIndex = stories.findIndex((s) => s.id === activeStoryId);
  const story = currentIndex >= 0 ? stories[currentIndex] : null;

  useEffect(() => {
    if (!story) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && currentIndex < stories.length - 1) {
        onSelectStory(stories[currentIndex + 1].id);
      }
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onSelectStory(stories[currentIndex - 1].id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [story, currentIndex, stories, onClose, onSelectStory]);

  if (!story) return null;

  const curator = curators.find((c) => c.id === story.curatorId) ?? curators[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F2236]/80 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={story.label}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#F4FAFF] border border-[#A1D4F9] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Story progress segments */}
        <div className="px-4 pt-3 pb-2 bg-white/90 border-b border-[#E7F4FE]">
          <div className="grid gap-1.5 mb-3" style={{ gridTemplateColumns: `repeat(${stories.length}, minmax(0, 1fr))` }}>
            {stories.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`切換至第 ${idx + 1} 則限時特輯`}
                onClick={() => onSelectStory(s.id)}
                className="h-1.5 rounded-full overflow-hidden bg-[#D4E9FA] transition-colors"
              >
                <span
                  className={`block h-full rounded-full transition-all ${
                    idx <= currentIndex ? 'bg-[#2E95DF] w-full' : 'w-0'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <AvatarView curator={curator} size="sm" />
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-sm font-semibold text-[#162C42] truncate">
                    {curator.name}
                  </span>
                  <VerifiedAngelBadge className="w-3.5 h-3.5 shrink-0" />
                </div>
                <p className="text-xs text-[#54708C] truncate">
                  {story.label} · {story.publishedLabel}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="關閉限時特輯"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#54708C] hover:bg-[#E7F4FE] hover:text-[#162C42] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Visual stage */}
        <div className="relative aspect-[4/3] bg-[#E7F4FE]">
          <PostMediaDisplay
            imageUrl={story.imageUrl}
            artworkId={story.artworkId}
            alt={story.headline}
          />

          {currentIndex > 0 && (
            <button
              type="button"
              onClick={() => onSelectStory(stories[currentIndex - 1].id)}
              aria-label="上一則限時特輯"
              className="absolute left-2 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-white/85 backdrop-blur-sm border border-[#CCE7FC] text-[#162C42] flex items-center justify-center hover:bg-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {currentIndex < stories.length - 1 && (
            <button
              type="button"
              onClick={() => onSelectStory(stories[currentIndex + 1].id)}
              aria-label="下一則限時特輯"
              className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-white/85 backdrop-blur-sm border border-[#CCE7FC] text-[#162C42] flex items-center justify-center hover:bg-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Story editorial note */}
        <div className="p-5 bg-white border-t border-[#E7F4FE]">
          <h3 className="font-display font-bold text-base text-[#162C42]">
            {story.headline}
          </h3>
          <p className="text-sm text-[#54708C] leading-relaxed mt-1.5">
            {story.note}
          </p>

          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="text-xs text-[#6E8AA6] tabular-nums">
              {currentIndex + 1} / {stories.length}
            </span>
            {story.linkedPostId && (
              <button
                type="button"
                onClick={() => {
                  const target = story.linkedPostId!;
                  onClose();
                  onOpenPost(target);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#2E95DF] hover:bg-[#1676BF] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <span>查看完整貼文</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
