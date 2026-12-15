import React, { useMemo } from 'react';
import { CuratedPost, CuratorProfile } from '../types';
import { AvatarView } from './AvatarView';
import { FeedPostCard } from './FeedPostCard';
import { AngelWingMark, VerifiedAngelBadge } from './TenshiArtworks';

export function OfficialInfoView({
  posts,
  curators,
  likedPostIds,
  savedPostIds,
  followedMemberIds,
  onToggleLike,
  onToggleSave,
  onOpenDetail,
  onOpenMember,
  onGoToFeed,
  onGoToMembers,
}: {
  posts: CuratedPost[];
  curators: CuratorProfile[];
  likedPostIds: string[];
  savedPostIds: string[];
  followedMemberIds: string[];
  onToggleLike: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onOpenDetail: (postId: string) => void;
  onOpenMember: (memberId: string) => void;
  onGoToFeed: () => void;
  onGoToMembers: () => void;
}) {
  const groupCurators = useMemo(
    () => curators.filter((c) => c.group === 'group'),
    [curators],
  );

  const prioritizedGroupCurators = useMemo(() => {
    return [...groupCurators].sort((a, b) => {
      const aFollowed = followedMemberIds.includes(a.id) ? 1 : 0;
      const bFollowed = followedMemberIds.includes(b.id) ? 1 : 0;
      return bFollowed - aFollowed;
    });
  }, [groupCurators, followedMemberIds]);

  const groupCuratorIds = useMemo(
    () => new Set(groupCurators.map((c) => c.id)),
    [groupCurators],
  );

  const followedGroupCount = useMemo(
    () => groupCurators.filter((c) => followedMemberIds.includes(c.id)).length,
    [groupCurators, followedMemberIds],
  );

  const groupPosts = useMemo(() => {
    return posts
      .filter((post) => groupCuratorIds.has(post.curatorId))
      .sort((a, b) => {
        const aFollowed = followedMemberIds.includes(a.curatorId) ? 1 : 0;
        const bFollowed = followedMemberIds.includes(b.curatorId) ? 1 : 0;
        return bFollowed - aFollowed;
      });
  }, [posts, groupCuratorIds, followedMemberIds]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Primary Group Feed Column */}
      <div className="lg:col-span-8 space-y-5">
        <section
          aria-label="團體帳號捷徑"
          className="bg-white border border-[#D4E9FA] rounded-2xl px-4 py-3.5"
        >
          <div className="flex items-center justify-between mb-2.5 px-1">
            <h2 className="text-xs font-medium text-[#54708C]">
              團體帳號 · {followedGroupCount > 0 ? '已追蹤帳號優先顯示' : '點擊進入主頁'}
            </h2>
            <button
              type="button"
              onClick={onGoToMembers}
              className="text-xs font-medium text-[#1676BF] hover:underline"
            >
              查看成員介紹
            </button>
          </div>
          <div className="flex items-start gap-5 overflow-x-auto scrollbar-hide pb-1">
            {prioritizedGroupCurators.map((member) => {
              const isFollowed = followedMemberIds.includes(member.id);
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => onOpenMember(member.id)}
                  className="group flex flex-col items-center gap-1.5 min-w-[84px] min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E95DF] rounded-xl py-1 transition-transform active:scale-[0.97]"
                >
                  <AvatarView curator={member} size="lg" hasStoryRing />
                  <span className="text-xs font-medium text-[#162C42] group-hover:text-[#1676BF] truncate max-w-[116px]">
                    {member.name}
                  </span>
                  <span className="text-[11px] text-[#6E8AA6] truncate max-w-[116px]">
                    {isFollowed ? `追蹤中 · ${member.role}` : member.role}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Group Feed Posts or Clean Empty State */}
        {groupPosts.length === 0 ? (
          <div className="bg-white border border-[#D4E9FA] rounded-2xl p-10 sm:p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-[#E7F4FE] text-[#2E95DF] mx-auto flex items-center justify-center mb-3">
              <AngelWingMark className="w-6 h-4" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#162C42]">
              目前尚未發佈任何團體官方貼文
            </h3>
            <p className="text-xs sm:text-sm text-[#54708C] mt-1.5 max-w-md mx-auto leading-relaxed">
              團體帳號「酸欠像素偶像居酒屋」的官方動態與貼文將會集中顯示在這裡。
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {groupCurators[0] && (
                <button
                  type="button"
                  onClick={() => onOpenMember(groupCurators[0].id)}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#2E95DF] hover:bg-[#1676BF] text-white text-xs font-medium transition-colors"
                >
                  前往團體主頁
                </button>
              )}
              <button
                type="button"
                onClick={onGoToFeed}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#E7F4FE] text-[#1676BF] text-xs font-medium hover:bg-[#CCE7FC] transition-colors"
              >
                回到精選動態
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {groupPosts.map((post) => {
              const curator =
                groupCurators.find((c) => c.id === post.curatorId) ??
                groupCurators[0];
              if (!curator) return null;
              return (
                <FeedPostCard
                  key={post.id}
                  post={post}
                  curator={curator}
                  isLiked={likedPostIds.includes(post.id)}
                  isSaved={savedPostIds.includes(post.id)}
                  onToggleLike={onToggleLike}
                  onToggleSave={onToggleSave}
                  onOpenDetail={onOpenDetail}
                  onOpenCurator={onOpenMember}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Right Sidebar (Desktop) */}
      <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
        <div className="bg-white border border-[#D4E9FA] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-base text-[#162C42]">
              官方團體帳號
            </h2>
            <button
              type="button"
              onClick={onGoToMembers}
              className="text-xs font-medium text-[#1676BF] hover:underline"
            >
              成員介紹
            </button>
          </div>
          <div className="divide-y divide-[#EDF6FD]">
            {prioritizedGroupCurators.map((member) => {
              const isFollowed = followedMemberIds.includes(member.id);
              return (
                <div
                  key={member.id}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenMember(member.id)}
                    className="flex items-center gap-3 min-w-0 text-left group"
                  >
                    <AvatarView curator={member} size="md" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-semibold text-[#162C42] group-hover:text-[#1676BF] truncate">
                          {member.name}
                        </span>
                        <VerifiedAngelBadge className="w-3.5 h-3.5 shrink-0" />
                      </div>
                      <p className="text-xs text-[#54708C] truncate">
                        {isFollowed ? `追蹤中 · ${member.role}` : member.role}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenMember(member.id)}
                    className="min-h-[36px] px-3 rounded-xl text-xs font-medium bg-[#F4FAFF] hover:bg-[#E7F4FE] text-[#1676BF] transition-colors whitespace-nowrap shrink-0"
                  >
                    主頁
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}
