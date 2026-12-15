import React, { useState } from 'react';
import { ArrowLeft, Bookmark, Grid3X3, Heart, Info, UserCheck, UserPlus } from 'lucide-react';
import { CuratedPost, CuratorProfile } from '../types';
import { AvatarView } from './AvatarView';
import { PostMediaDisplay, VerifiedAngelBadge } from './TenshiArtworks';

export function MemberProfileView({
  member,
  posts,
  isFollowed,
  hasCheered,
  onBack,
  onToggleFollow,
  onCheer,
  onOpenPost,
}: {
  member: CuratorProfile;
  posts: CuratedPost[];
  isFollowed: boolean;
  hasCheered: boolean;
  onBack: () => void;
  onToggleFollow: (memberId: string) => void;
  onCheer: (memberId: string) => void;
  onOpenPost: (postId: string) => void;
}) {
  const [profileTab, setProfileTab] = useState<'grid' | 'about'>('grid');

  const memberPosts = posts.filter((p) => p.curatorId === member.id);

  return (
    <section className="space-y-5">
      {/* IG Profile Top Navigation Strip */}
      <div className="bg-white border border-[#D4E9FA] rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-2.5 -ml-1 rounded-xl inline-flex items-center gap-1.5 text-sm font-medium text-[#162C42] hover:bg-[#F4FAFF] hover:text-[#1676BF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回成員介紹</span>
        </button>

        <span className="text-xs font-mono text-[#54708C] truncate">
          @{member.handle}
        </span>
      </div>

      {/* Main IG Profile Card */}
      <div className="bg-white border border-[#D4E9FA] rounded-3xl overflow-hidden">
        {/* Soft Mizuiro Cover Accent */}
        <div className="h-24 sm:h-28 bg-gradient-to-r from-[#E7F4FE] via-[#F4FAFF] to-[#CCE7FC] border-b border-[#E7F4FE] px-6 flex items-end justify-end pb-3">
          <span className="text-xs font-medium text-[#1676BF]">
            {member.role} · {member.curatedSince}
          </span>
        </div>

        <div className="px-5 sm:px-8 pb-6">
          {/* Avatar + Action Buttons */}
          <div className="-mt-10 sm:-mt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="rounded-full bg-white p-1 border border-[#D4E9FA] shadow-sm">
                <AvatarView curator={member} size="xl" hasStoryRing />
              </div>
              <div className="pb-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h1 className="font-display font-bold text-xl sm:text-2xl text-[#162C42] truncate">
                    {member.name}
                  </h1>
                  <VerifiedAngelBadge className="w-4 h-4 shrink-0" />
                </div>
                <p className="text-xs sm:text-sm text-[#54708C]">
                  @{member.handle} · {member.role}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onToggleFollow(member.id)}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  isFollowed
                    ? 'bg-[#E7F4FE] text-[#1676BF] border border-[#A1D4F9]'
                    : 'bg-[#2E95DF] hover:bg-[#1676BF] text-white'
                }`}
              >
                {isFollowed ? (
                  <>
                    <UserCheck className="w-4 h-4" />
                    <span>追蹤中</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    <span>追蹤帳號</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onCheer(member.id)}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap ${
                  hasCheered
                    ? 'bg-[#F4FAFF] border-[#2E95DF] text-[#1676BF]'
                    : 'bg-white border-[#CCE7FC] text-[#54708C] hover:text-[#162C42] hover:bg-[#F4FAFF]'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${
                    hasCheered ? 'fill-[#2E95DF] text-[#2E95DF]' : ''
                  }`}
                />
                <span>{hasCheered ? '已應援' : '應援'}</span>
              </button>
            </div>
          </div>

          {/* Bio & Metadata */}
          <div className="mt-5 space-y-2 max-w-2xl">
            {member.bio && (
              <p className="text-sm text-[#35506B] leading-relaxed whitespace-pre-line">
                {member.bio}
              </p>
            )}
            <div className="text-xs text-[#54708C] flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5 tabular-nums">
              <span>貼文 {memberPosts.length}</span>
              {member.mbtiOrTrait && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{member.mbtiOrTrait}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* IG Profile Content Tabs */}
        <div className="border-t border-[#E7F4FE] grid grid-cols-2">
          <button
            type="button"
            onClick={() => setProfileTab('grid')}
            className={`min-h-[46px] flex items-center justify-center gap-2 text-xs font-medium border-t-2 transition-colors ${
              profileTab === 'grid'
                ? 'border-[#2E95DF] text-[#1676BF] bg-[#F4FAFF]/50'
                : 'border-transparent text-[#54708C] hover:text-[#162C42]'
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
            <span className="tabular-nums">貼文 ({memberPosts.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setProfileTab('about')}
            className={`min-h-[46px] flex items-center justify-center gap-2 text-xs font-medium border-t-2 transition-colors ${
              profileTab === 'about'
                ? 'border-[#2E95DF] text-[#1676BF] bg-[#F4FAFF]/50'
                : 'border-transparent text-[#54708C] hover:text-[#162C42]'
            }`}
          >
            <Info className="w-4 h-4" />
            <span>帳號資訊</span>
          </button>
        </div>

        {/* IG Tab Body */}
        <div className="p-5 sm:p-6 bg-[#F4FAFF]/40">
          {profileTab === 'grid' ? (
            memberPosts.length === 0 ? (
              <div className="py-12 px-4 text-center bg-white border border-[#E7F4FE] rounded-2xl">
                <div className="w-12 h-12 rounded-full bg-[#E7F4FE] text-[#1676BF] mx-auto flex items-center justify-center mb-3">
                  <Bookmark className="w-5 h-5" />
                </div>
                <p className="font-display font-bold text-base text-[#162C42]">
                  尚無已發佈的貼文
                </p>
                <p className="text-xs sm:text-sm text-[#54708C] mt-1 max-w-sm mx-auto">
                  {member.name} 的帳號目前尚未發佈任何公開貼文，敬請期待後續官方策展更新。
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {memberPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => onOpenPost(post.id)}
                    className="group relative aspect-square rounded-2xl overflow-hidden border border-[#D4E9FA] bg-white text-left"
                  >
                    <PostMediaDisplay
                      imageUrl={post.imageUrl}
                      artworkId={post.artworkId}
                      alt={post.title || post.caption}
                      compact
                      imagePosition={post.imagePosition}
                    />
                  </button>
                ))}
              </div>
            )
          ) : (
            <div className="bg-white border border-[#E7F4FE] rounded-2xl p-5 space-y-3 text-sm">
              <div className="flex items-center justify-between py-1 border-b border-[#F4FAFF]">
                <span className="text-[#54708C]">成員名稱</span>
                <span className="font-medium text-[#162C42]">{member.name}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-[#F4FAFF]">
                <span className="text-[#54708C]">帳號代碼</span>
                <span className="font-mono text-[#162C42]">@{member.handle}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-[#54708C]">所屬編制</span>
                <span className="font-medium text-[#1676BF]">{member.role}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
