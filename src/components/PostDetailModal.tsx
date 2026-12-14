import React, { useEffect } from 'react';
import { Bookmark, Heart, X } from 'lucide-react';
import { CuratedPost, CuratorProfile } from '../types';
import { AvatarView } from './AvatarView';
import { PostMediaDisplay, VerifiedAngelBadge } from './TenshiArtworks';

export function PostDetailModal({
  post,
  curator,
  isLiked,
  isSaved,
  onClose,
  onToggleLike,
  onToggleSave,
  onOpenCurator,
}: {
  post: CuratedPost | null;
  curator: CuratorProfile | null;
  isLiked: boolean;
  isSaved: boolean;
  onClose: () => void;
  onToggleLike: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onOpenCurator: (curatorId: string) => void;
}) {
  useEffect(() => {
    if (!post) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [post, onClose]);

  if (!post || !curator) return null;

  const likeCount = post.initialLikes + (isLiked ? 1 : 0);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F2236]/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={post.title || `${curator.name} 的貼文`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white border border-[#A1D4F9] rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left media */}
        <div
          className={`lg:col-span-7 bg-[#E7F4FE] relative ${
            post.squareCrop ? 'aspect-square' : 'min-h-[260px] lg:min-h-[520px]'
          } flex items-center justify-center overflow-hidden`}
        >
          <PostMediaDisplay
            imageUrl={post.imageUrl}
            artworkId={post.artworkId}
            alt={post.title || post.caption}
            imagePosition={post.imagePosition}
          />
        </div>

        {/* Right details */}
        <div className="lg:col-span-5 flex flex-col max-h-[52vh] lg:max-h-[90vh] bg-white border-t lg:border-t-0 lg:border-l border-[#E7F4FE]">
          <div className="px-4 py-3.5 border-b border-[#E7F4FE] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCurator(curator.id);
              }}
              className="flex items-center gap-2.5 min-w-0 text-left group"
            >
              <AvatarView curator={curator} size="sm" />
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-sm font-semibold text-[#162C42] group-hover:text-[#1676BF] truncate">
                    {curator.name}
                  </span>
                  <VerifiedAngelBadge className="w-3.5 h-3.5 shrink-0" />
                </div>
                <p className="text-xs text-[#54708C] truncate">
                  {post.locationLabel ? `${post.locationLabel} · ` : ''}
                  {post.publishedLabel}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="關閉貼文詳情"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#54708C] hover:bg-[#E7F4FE] hover:text-[#162C42] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {post.channel && (
              <span className="text-xs font-medium text-[#1676BF]">
                {post.channel}
              </span>
            )}
            {post.title && (
              <h2 className="font-display font-bold text-lg text-[#162C42] mt-1 leading-snug">
                {post.title}
              </h2>
            )}
            <p className="text-sm text-[#162C42] leading-relaxed mt-1 whitespace-pre-line">
              {post.caption}
            </p>
          </div>

          <div className="p-3.5 border-t border-[#E7F4FE] bg-[#F4FAFF]/70 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onToggleLike(post.id)}
              className={`min-h-[40px] px-3 rounded-xl inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                isLiked
                  ? 'bg-[#E7F4FE] text-[#1676BF]'
                  : 'bg-white border border-[#CCE7FC] text-[#54708C] hover:text-[#162C42]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${isLiked ? 'fill-[#2E95DF] text-[#2E95DF]' : ''}`}
              />
              <span className="tabular-nums">{likeCount} 喜歡</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(post.id)}
              className={`min-h-[40px] px-3 rounded-xl inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                isSaved
                  ? 'bg-[#E7F4FE] text-[#1676BF]'
                  : 'bg-white border border-[#CCE7FC] text-[#54708C] hover:text-[#162C42]'
              }`}
            >
              <Bookmark
                className={`w-4 h-4 ${isSaved ? 'fill-[#2E95DF] text-[#2E95DF]' : ''}`}
              />
              <span>{isSaved ? '已收藏' : '加入收藏'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
