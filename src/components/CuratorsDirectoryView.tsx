import React from 'react';
import { ChevronRight, UserCheck, UserPlus } from 'lucide-react';
import { CuratedPost, CuratorProfile } from '../types';
import { AvatarView } from './AvatarView';
import { AngelWingMark, VerifiedAngelBadge } from './TenshiArtworks';

export function CuratorsDirectoryView({
  curators,
  posts,
  followedMemberIds,
  onOpenMember,
  onToggleFollow,
}: {
  curators: CuratorProfile[];
  posts: CuratedPost[];
  followedMemberIds: string[];
  onOpenMember: (memberId: string) => void;
  onToggleFollow: (memberId: string) => void;
}) {
  const leaders = curators.filter((m) => m.group === 'leader');
  const trainees = curators.filter((m) => m.group === 'trainee');
  const groupAccounts = curators.filter((m) => m.group === 'group');

  const renderMemberCard = (member: CuratorProfile) => {
    const postCount = posts.filter((p) => p.curatorId === member.id).length;
    const isFollowed = followedMemberIds.includes(member.id);

    return (
      <article
        key={member.id}
        className="bg-white border border-[#D4E9FA] hover:border-[#6AB8F4] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors"
      >
        <button
          type="button"
          onClick={() => onOpenMember(member.id)}
          className="flex items-start gap-4 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E95DF] rounded-xl"
        >
          <AvatarView curator={member} size="lg" hasStoryRing />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="font-display font-bold text-lg text-[#162C42] group-hover:text-[#1676BF] transition-colors truncate">
                {member.name}
              </h3>
              <VerifiedAngelBadge className="w-4 h-4 shrink-0" />
            </div>
            <p className="text-xs text-[#1676BF] font-medium mt-0.5">
              @{member.handle} · {member.role}
            </p>
            {member.bio && (
              <p className="text-sm text-[#35506B] leading-relaxed mt-2 whitespace-pre-line">
                {member.bio}
              </p>
            )}
          </div>
        </button>

        <div className="pt-3 border-t border-[#EDF6FD] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#54708C] tabular-nums">
            <span>貼文 {postCount}</span>
            {member.mbtiOrTrait && (
              <>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{member.mbtiOrTrait}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFollow(member.id)}
              className={`min-h-[40px] px-3.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                isFollowed
                  ? 'bg-[#F4FAFF] border border-[#A1D4F9] text-[#1676BF]'
                  : 'bg-[#E7F4FE] text-[#1676BF] hover:bg-[#CCE7FC]'
              }`}
            >
              {isFollowed ? (
                <>
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>追蹤中</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>追蹤</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenMember(member.id)}
              className="min-h-[40px] px-3.5 rounded-xl text-xs font-medium bg-[#2E95DF] hover:bg-[#1676BF] text-white inline-flex items-center gap-1 transition-colors whitespace-nowrap"
            >
              <span>進入主頁</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="space-y-8">
      {/* Page Title Card */}
      <div className="bg-white border border-[#D4E9FA] rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2 text-[#1676BF] text-xs font-medium mb-1">
          <AngelWingMark className="w-5 h-3.5" />
          <span>KEEP CUTE MEMBERS</span>
        </div>
        <h1 className="font-display font-bold text-2xl text-[#162C42]">
          成員介紹
        </h1>
        <p className="text-xs sm:text-sm text-[#54708C] mt-1.5 leading-relaxed max-w-2xl">
          點擊任一成員卡片即可開啟專屬帳號主頁，瀏覽個人簡介、發佈動態與進行追蹤應援。
        </p>
      </div>

      {/* Block 1: 團長/製作人 */}
      <div className="space-y-3.5">
        <div className="flex items-baseline justify-between px-1">
          <h2 className="font-display font-bold text-lg text-[#162C42]">
            團長 / 製作人
          </h2>
          <span className="text-xs text-[#54708C] tabular-nums">
            {leaders.length} 位核心成員
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {leaders.map(renderMemberCard)}
        </div>
      </div>

      {/* Block 2: 練習生 */}
      <div className="space-y-3.5">
        <div className="flex items-baseline justify-between px-1">
          <h2 className="font-display font-bold text-lg text-[#162C42]">
            練習生
          </h2>
          <span className="text-xs text-[#54708C] tabular-nums">
            {trainees.length} 位養成成員
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {trainees.map(renderMemberCard)}
        </div>
      </div>

      {/* Block 3: 團體帳號 */}
      <div className="space-y-3.5">
        <div className="flex items-baseline justify-between px-1">
          <h2 className="font-display font-bold text-lg text-[#162C42]">
            團體帳號
          </h2>
          <span className="text-xs text-[#54708C] tabular-nums">
            {groupAccounts.length} 個團體帳號
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {groupAccounts.map(renderMemberCard)}
        </div>
      </div>
    </section>
  );
}
