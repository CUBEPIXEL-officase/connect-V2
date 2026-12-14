import React, { useState } from 'react';
import { Bookmark, Check, Heart, Share2 } from 'lucide-react';
import { CuratedPost, CuratorProfile } from '../types';
import { AvatarView } from './AvatarView';
import { PostMediaDisplay, VerifiedAngelBadge } from './TenshiArtworks';

export function FeedPostCard({
  post,
  curator,
  isLiked,
  isSaved,
  onToggleLike,
  onToggleSave,
  onOpenDetail,
  onOpenCurator,
}: {
  post: CuratedPost;
  curator: CuratorProfile;
  isLiked: boolean;
  isSaved: boolean;
  onToggleLike: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onOpenDetail: (postId: string) => void;
  onOpenCurator: (curatorId: string) => void;
}) {
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [copied, setCopied] = useState(false);

  const likeCount = post.initialLikes + (isLiked ? 1 : 0);

  const handleDoubleTap = () => {
    if (!isLiked) {
      onToggleLike(post.id);
    }
    setShowHeartBurst(false);
    requestAnimationFrame(() => {
      setShowHeartBurst(true);
    });
    setTimeout(() => setShowHeartBurst(false), 700);
  };

  const handleCopyShare = () => {
    const shareUrl = `${window.location.origin}/?post=${post.id}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <article className="bg-white border border-[#D4E9FA] rounded-2xl overflow-hidden">
      {/* Post Header */}
      <header className="flex items-center justify-between gap-3 px-4 py-3.5">
        <button
          type="button"
          onClick={() => onOpenCurator(curator.id)}
          className="flex items-center gap-3 min-w-0 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E95DF] rounded-xl pr-2"
        >
          <AvatarView curator={curator} size="md" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-[#162C42] group-hover:text-[#1676BF] transition-colors truncate">
                {curator.name}
              </span>
              <VerifiedAngelBadge className="w-4 h-4 shrink-0" />
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#54708C] truncate">
              <span>@{curator.handle}</span>
              {post.locationLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{post.locationLabel}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{post.publishedLabel}</span>
            </div>
          </div>
        </button>

        {post.channel && (
          <span className="text-xs font-medium text-[#1676BF] whitespace-nowrap shrink-0">
            {post.channel}
          </span>
        )}
      </header>

      {/* Media Surface */}
      <div
        className={`relative ${
          post.squareCrop ? 'aspect-square' : 'aspect-[4/3]'
        } bg-[#E7F4FE] border-y border-[#E7F4FE] cursor-pointer overflow-hidden`}
        onDoubleClick={handleDoubleTap}
        title="雙擊圖片即可按讚"
      >
        <PostMediaDisplay
          imageUrl={post.imageUrl}
          artworkId={post.artworkId}
          alt={post.title || post.caption}
          imagePosition={post.imagePosition}
        />

        {showHeartBurst && (
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="w-20 h-20 rounded-full bg-white/85 backdrop-blur-sm border border-[#A1D4F9] flex items-center justify-center shadow-lg animate-heart-burst">
              <Heart className="w-10 h-10 text-[#2E95DF] fill-[#2E95DF]" />
            </div>
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="px-4 pt-2.5 pb-1 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onToggleLike(post.id)}
            aria-pressed={isLiked}
            aria-label={isLiked ? '取消愛心' : '給予愛心'}
            className={`min-h-[44px] min-w-[44px] px-2.5 rounded-xl inline-flex items-center gap-1.5 text-sm font-medium transition-colors active:scale-95 ${
              isLiked
                ? 'text-[#1676BF] bg-[#E7F4FE]'
                : 'text-[#54708C] hover:text-[#162C42] hover:bg-[#F4FAFF]'
            }`}
          >
            <Heart
              className={`w-5 h-5 transition-transform ${
                isLiked ? 'fill-[#2E95DF] text-[#2E95DF]' : ''
              }`}
            />
            <span className="tabular-nums text-xs">{likeCount}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyShare}
            aria-label="複製貼文連結"
            className="min-h-[44px] min-w-[44px] px-2.5 rounded-xl inline-flex items-center gap-1.5 text-xs font-medium text-[#54708C] hover:text-[#162C42] hover:bg-[#F4FAFF] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#1676BF]" />
                <span className="text-[#1676BF] whitespace-nowrap">已複製</span>
              </>
            ) : (
              <Share2 className="w-5 h-5" />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(post.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? '取消收藏' : '收藏這篇貼文'}
          className={`min-h-[44px] min-w-[44px] px-2.5 rounded-xl inline-flex items-center justify-center transition-colors ${
            isSaved
              ? 'text-[#1676BF] bg-[#E7F4FE]'
              : 'text-[#54708C] hover:text-[#162C42] hover:bg-[#F4FAFF]'
          }`}
        >
          <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-[#2E95DF] text-[#2E95DF]' : ''}`} />
        </button>
      </div>

      {/* Editorial Body */}
      <div className="px-4 pb-4 space-y-2.5">
        <div>
          {post.title && (
            <h3 className="font-display font-bold text-base sm:text-[17px] text-[#162C42] leading-snug mb-1.5">
              <button
                type="button"
                onClick={() => onOpenDetail(post.id)}
                className="text-left hover:text-[#1676BF] transition-colors"
              >
                {post.title}
              </button>
            </h3>
          )}
          <p className="text-sm text-[#162C42] leading-relaxed whitespace-pre-line">
            {post.caption}
          </p>
        </div>
      </div>
    </article>
  );
}
