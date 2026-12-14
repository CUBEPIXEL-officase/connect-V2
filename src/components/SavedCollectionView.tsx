import React, { useState } from 'react';
import { Heart, Search, Trash2, UserCheck, X } from 'lucide-react';
import { CuratedPost, CuratorProfile } from '../types';
import { AvatarView } from './AvatarView';
import { PostMediaDisplay } from './TenshiArtworks';

export function SavedCollectionView({
  posts,
  curators,
  likedPostIds,
  followedMemberIds,
  onOpenPost,
  onToggleLike,
  onClearAllLiked,
  onOpenMember,
  onToggleFollow,
  onGoToFeed,
}: {
  posts: CuratedPost[];
  curators: CuratorProfile[];
  likedPostIds: string[];
  followedMemberIds: string[];
  onOpenPost: (postId: string) => void;
  onToggleLike: (postId: string) => void;
  onClearAllLiked: () => void;
  onOpenMember: (memberId: string) => void;
  onToggleFollow: (memberId: string) => void;
  onGoToFeed: () => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const followedMembers = curators.filter((c) => followedMemberIds.includes(c.id));
  const likedPosts = posts.filter((p) => likedPostIds.includes(p.id));
  const normalized = searchQuery.trim().toLowerCase();

  const filteredLikedPosts = likedPosts.filter((post) => {
    if (!normalized) return true;
    const curator = curators.find((c) => c.id === post.curatorId);
    return (
      (post.title?.toLowerCase().includes(normalized) ?? false) ||
      post.caption.toLowerCase().includes(normalized) ||
      (curator?.name.toLowerCase().includes(normalized) ?? false)
    );
  });

  return (
    <section className="space-y-5">
      {/* Cookie Summary + Fast Search */}
      <div className="bg-white border border-[#D4E9FA] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-xl text-[#162C42]">
              點心貼文紀錄
            </h1>
            <p className="text-xs sm:text-sm text-[#54708C] mt-0.5 tabular-nums">
              Cookie 已記錄：追蹤 {followedMemberIds.length} 個帳號 · 點心 {likedPostIds.length} 篇貼文
            </p>
          </div>

          {likedPostIds.length > 0 && (
            <button
              type="button"
              onClick={onClearAllLiked}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#F4FAFF] border border-[#CCE7FC] hover:bg-[#E7F4FE] text-xs font-medium text-[#54708C] hover:text-[#162C42] inline-flex items-center gap-1.5 self-start sm:self-auto transition-colors whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>清除點心 Cookie</span>
            </button>
          )}
        </div>

        {/* Cookie Followed Accounts Strip */}
        <div className="pt-3 border-t border-[#EDF6FD]">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-medium text-[#54708C]">
              Cookie 記錄的追蹤帳號（於精選頁面優先顯示）
            </h2>
            <span className="text-xs text-[#6E8AA6] tabular-nums">
              {followedMembers.length} 個帳號
            </span>
          </div>
          {followedMembers.length === 0 ? (
            <p className="text-xs text-[#6E8AA6]">
              尚未追蹤任何成員帳號，前往「成員介紹」追蹤後將優先顯示於精選動態。
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {followedMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-[#F4FAFF] border border-[#DCEEFD] rounded-xl px-3 py-2 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenMember(member.id)}
                    className="flex items-center gap-2.5 min-w-0 text-left group"
                  >
                    <AvatarView curator={member} size="sm" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#162C42] group-hover:text-[#1676BF] truncate">
                        {member.name}
                      </div>
                      <div className="text-[11px] text-[#54708C] truncate">
                        @{member.handle}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFollow(member.id)}
                    className="min-h-[34px] px-2.5 rounded-lg text-xs font-medium bg-white border border-[#CCE7FC] text-[#1676BF] hover:bg-[#E7F4FE] inline-flex items-center gap-1 shrink-0 transition-colors"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>追蹤中</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Fast Search */}
        <div className="pt-1">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6E8AA6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="快速查找點心貼文（標題、成員）..."
              aria-label="搜尋點心貼文"
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#F4FAFF] border border-[#CCE7FC] text-sm text-[#162C42] placeholder:text-[#6E8AA6] focus:outline-none focus:border-[#2E95DF]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="清除搜尋字詞"
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg text-[#6E8AA6] hover:text-[#162C42]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {likedPosts.length === 0 ? (
        <div className="bg-white border border-[#D4E9FA] rounded-2xl p-10 sm:p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-[#E7F4FE] text-[#2E95DF] mx-auto flex items-center justify-center mb-3">
            <Heart className="w-5 h-5" />
          </div>
          <p className="font-display font-bold text-base text-[#162C42]">
            目前尚未有 Cookie 點心貼文紀錄
          </p>
          <p className="text-xs sm:text-sm text-[#54708C] mt-1.5 max-w-md mx-auto leading-relaxed">
            當您在貼文按下愛心（點心）後，系統會自動透過 Cookie 記住該篇貼文，讓您在這裡快速搜尋與回顧。
          </p>
          <button
            type="button"
            onClick={onGoToFeed}
            className="mt-5 min-h-[44px] px-5 py-2 rounded-xl bg-[#2E95DF] hover:bg-[#1676BF] text-white text-xs font-medium transition-colors"
          >
            前往精選動態
          </button>
        </div>
      ) : filteredLikedPosts.length === 0 ? (
        <div className="bg-white border border-[#D4E9FA] rounded-2xl p-10 text-center">
          <p className="text-sm font-medium text-[#162C42]">
            找不到符合篩選條件的點心貼文
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
            }}
            className="mt-4 min-h-[44px] px-4 py-2 rounded-xl bg-[#E7F4FE] text-[#1676BF] text-xs font-medium hover:bg-[#CCE7FC] transition-colors"
          >
            重設查找條件
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLikedPosts.map((post) => {
            const curator = curators.find((c) => c.id === post.curatorId) ?? curators[0];
            return (
              <article
                key={post.id}
                className="bg-white border border-[#D4E9FA] rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() => onOpenPost(post.id)}
                  className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E95DF]"
                >
                  <div className={`${post.squareCrop ? 'aspect-square' : 'aspect-[4/3]'} bg-[#E7F4FE] overflow-hidden`}>
                    <PostMediaDisplay
                      imageUrl={post.imageUrl}
                      artworkId={post.artworkId}
                      alt={post.title || post.caption}
                      compact
                      imagePosition={post.imagePosition}
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-[#54708C] truncate">
                      {curator.name}
                      {post.channel ? ` · ${post.channel}` : ''}
                    </div>
                    <h3 className="font-display font-bold text-sm text-[#162C42] group-hover:text-[#1676BF] line-clamp-2 mt-1 leading-snug">
                      {post.title || post.caption}
                    </h3>
                  </div>
                </button>
                <div className="px-4 pb-3 pt-1 flex items-center justify-between border-t border-[#F4FAFF]">
                  <span className="text-xs text-[#6E8AA6]">{post.publishedLabel}</span>
                  <button
                    type="button"
                    onClick={() => onToggleLike(post.id)}
                    aria-label="取消點心"
                    className="min-h-[36px] px-2.5 rounded-lg text-xs font-medium text-[#1676BF] hover:bg-[#E7F4FE] inline-flex items-center gap-1 transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5 fill-[#2E95DF] text-[#2E95DF]" />
                    <span>取消點心</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
