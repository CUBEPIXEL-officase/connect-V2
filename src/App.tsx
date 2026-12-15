import React, { useEffect, useMemo, useState } from 'react';
import { Heart, Home, Megaphone, Users, X } from 'lucide-react';
import {
  ANGEL_STORIES,
  CURATORS,
  INITIAL_POSTS,
} from './data/curatedData';
import { NavTab } from './types';
import { getCookieJson, setCookieJson } from './utils/cookies';
import { AvatarView } from './components/AvatarView';
import { CuratorsDirectoryView } from './components/CuratorsDirectoryView';
import { FeedPostCard } from './components/FeedPostCard';
import { MemberProfileView } from './components/MemberProfileView';
import { OfficialInfoView } from './components/OfficialInfoView';
import { PostDetailModal } from './components/PostDetailModal';
import { SavedCollectionView } from './components/SavedCollectionView';
import { StoriesTray } from './components/StoriesTray';
import { StoryViewerModal } from './components/StoryViewerModal';
import { AngelWingMark, VerifiedAngelBadge } from './components/TenshiArtworks';

const COOKIE_KEYS = {
  likedPosts: 'staycute_liked_posts_cookie',
  followedMembers: 'staycute_followed_members_cookie',
};

const STORAGE_KEYS = {
  saved: 'staycute_saved_posts_v2',
  viewedStories: 'staycute_viewed_stories_v2',
  followedMembersLegacy: 'staycute_followed_members_v1',
  cheeredMembers: 'staycute_cheered_members_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('feed');
  const [activeCuratorFilter, setActiveCuratorFilter] = useState<string | null>(null);

  const [likedPostIds, setLikedPostIds] = useState<string[]>(() =>
    getCookieJson<string[]>(COOKIE_KEYS.likedPosts, []),
  );
  const [savedPostIds, setSavedPostIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.saved, []),
  );
  const [viewedStoryIds, setViewedStoryIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.viewedStories, []),
  );

  const [followedMemberIds, setFollowedMemberIds] = useState<string[]>(() => {
    const fromCookie = getCookieJson<string[] | null>(
      COOKIE_KEYS.followedMembers,
      null,
    );
    if (fromCookie !== null) return fromCookie;
    return readStorage<string[]>(STORAGE_KEYS.followedMembersLegacy, []);
  });
  const [cheeredMemberIds, setCheeredMemberIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.cheeredMembers, []),
  );

  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [detailPostId, setDetailPostId] = useState<string | null>(null);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  useEffect(() => {
    setCookieJson(COOKIE_KEYS.likedPosts, likedPostIds);
  }, [likedPostIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedPostIds));
    } catch {
      // ignore storage errors
    }
  }, [savedPostIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.viewedStories,
        JSON.stringify(viewedStoryIds),
      );
    } catch {
      // ignore storage errors
    }
  }, [viewedStoryIds]);

  useEffect(() => {
    setCookieJson(COOKIE_KEYS.followedMembers, followedMemberIds);
  }, [followedMemberIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.cheeredMembers,
        JSON.stringify(cheeredMemberIds),
      );
    } catch {
      // ignore storage errors
    }
  }, [cheeredMemberIds]);

  const handleToggleLike = (postId: string) => {
    setLikedPostIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId],
    );
  };

  const handleClearAllLiked = () => {
    setLikedPostIds([]);
  };

  const handleToggleSave = (postId: string) => {
    setSavedPostIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId],
    );
  };

  const handleToggleFollow = (memberId: string) => {
    setFollowedMemberIds((prev) =>
      prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId],
    );
  };

  const handleToggleCheer = (memberId: string) => {
    setCheeredMemberIds((prev) =>
      prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId],
    );
  };

  const handleSelectStory = (storyId: string) => {
    setActiveStoryId(storyId);
    setViewedStoryIds((prev) => (prev.includes(storyId) ? prev : [...prev, storyId]));
  };

  const handleOpenMemberProfile = (memberId: string) => {
    setActiveTab('curators');
    setSelectedMemberId(memberId);
  };

  const handleSwitchNavTab = (tab: NavTab) => {
    setSelectedMemberId(null);
    setActiveTab(tab);
  };

  const prioritizedCurators = useMemo(() => {
    return [...CURATORS].sort((a, b) => {
      const aFollowed = followedMemberIds.includes(a.id) ? 1 : 0;
      const bFollowed = followedMemberIds.includes(b.id) ? 1 : 0;
      return bFollowed - aFollowed;
    });
  }, [followedMemberIds]);

  const filteredPosts = useMemo(() => {
    return INITIAL_POSTS.filter((post) => {
      if (activeCuratorFilter && post.curatorId !== activeCuratorFilter) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      const aFollowed = followedMemberIds.includes(a.curatorId) ? 1 : 0;
      const bFollowed = followedMemberIds.includes(b.curatorId) ? 1 : 0;
      return bFollowed - aFollowed;
    });
  }, [activeCuratorFilter, followedMemberIds]);

  const activeFilterCurator = activeCuratorFilter
    ? CURATORS.find((c) => c.id === activeCuratorFilter) ?? null
    : null;

  const detailPost = detailPostId
    ? INITIAL_POSTS.find((p) => p.id === detailPostId) ?? null
    : null;
  const detailCurator = detailPost
    ? CURATORS.find((c) => c.id === detailPost.curatorId) ?? CURATORS[0]
    : null;

  const selectedMember = selectedMemberId
    ? CURATORS.find((c) => c.id === selectedMemberId) ?? null
    : null;

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'feed', label: '精選動態', icon: <Home className="w-5 h-5" /> },
    { id: 'official', label: '官方資訊', icon: <Megaphone className="w-5 h-5" /> },
    { id: 'curators', label: '成員介紹', icon: <Users className="w-5 h-5" /> },
    { id: 'liked', label: '點心貼文', icon: <Heart className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen pb-20 md:pb-12 text-[#162C42]">
      {/* Top Bar: 1-row 3-zone contract */}
      <header className="sticky top-0 z-30 h-14 bg-white/88 backdrop-blur-md border-b border-[#D4E9FA]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark */}
          <button
            type="button"
            onClick={() => {
              setSelectedMemberId(null);
              setActiveTab('feed');
              setActiveCuratorFilter(null);
            }}
            className="font-display font-bold text-lg tracking-tight text-[#162C42] hover:text-[#1676BF] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E95DF] rounded-lg"
          >
            <AngelWingMark className="w-6 h-4 text-[#2E95DF]" />
            <span>保持可愛大論壇</span>
          </button>

          {/* Zone 2: 4 clean single-line text nav links */}
          <nav
            aria-label="主導覽列"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSwitchNavTab(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#1676BF] border-[#2E95DF]'
                      : 'text-[#54708C] border-transparent hover:text-[#162C42]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Shell */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7">
        {selectedMember ? (
          <MemberProfileView
            member={selectedMember}
            posts={INITIAL_POSTS}
            isFollowed={followedMemberIds.includes(selectedMember.id)}
            hasCheered={cheeredMemberIds.includes(selectedMember.id)}
            onBack={() => setSelectedMemberId(null)}
            onToggleFollow={handleToggleFollow}
            onCheer={handleToggleCheer}
            onOpenPost={setDetailPostId}
          />
        ) : activeTab === 'feed' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Primary IG-inspired Feed Column */}
            <div className="lg:col-span-8 space-y-5">
              {ANGEL_STORIES.length > 0 ? (
                <StoriesTray
                  stories={ANGEL_STORIES}
                  curators={CURATORS}
                  viewedStoryIds={viewedStoryIds}
                  onSelectStory={handleSelectStory}
                />
              ) : (
                <section
                  aria-label="成員帳號捷徑"
                  className="bg-white border border-[#D4E9FA] rounded-2xl px-4 py-3.5"
                >
                  <div className="flex items-center justify-between mb-2.5 px-1">
                    <h2 className="text-xs font-medium text-[#54708C]">
                      駐站成員帳號 · {followedMemberIds.length > 0 ? '已追蹤帳號優先顯示' : '點擊進入主頁'}
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleSwitchNavTab('curators')}
                      className="text-xs font-medium text-[#1676BF] hover:underline"
                    >
                      查看成員介紹
                    </button>
                  </div>
                  <div className="flex items-start gap-5 overflow-x-auto scrollbar-hide pb-1">
                    {prioritizedCurators.map((member) => {
                      const isFollowed = followedMemberIds.includes(member.id);
                      return (
                        <button
                          key={member.id}
                          type="button"
                          onClick={() => handleOpenMemberProfile(member.id)}
                          className="group flex flex-col items-center gap-1.5 min-w-[84px] min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E95DF] rounded-xl py-1 transition-transform active:scale-[0.97]"
                        >
                          <AvatarView curator={member} size="lg" hasStoryRing />
                          <span className="text-xs font-medium text-[#162C42] group-hover:text-[#1676BF] truncate max-w-[96px]">
                            {member.name}
                          </span>
                          <span className="text-[11px] text-[#6E8AA6] truncate max-w-[96px]">
                            {isFollowed ? `追蹤中 · ${member.role}` : member.role}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Active Curator Filter Bar */}
              {activeFilterCurator && (
                <div className="bg-[#E7F4FE] border border-[#A1D4F9] rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-[#162C42] min-w-0 truncate">
                    <span className="font-medium">目前篩選：</span>
                    <span>{activeFilterCurator.name}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCuratorFilter(null);
                    }}
                    className="inline-flex items-center gap-1 text-[#1676BF] font-medium hover:underline whitespace-nowrap shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>清除篩選</span>
                  </button>
                </div>
              )}

              {/* Feed Posts or Clean Empty State */}
              {filteredPosts.length === 0 ? (
                <div className="bg-white border border-[#D4E9FA] rounded-2xl p-10 sm:p-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#E7F4FE] text-[#2E95DF] mx-auto flex items-center justify-center mb-3">
                    <AngelWingMark className="w-6 h-4" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#162C42]">
                    目前尚未發佈任何文章
                  </h3>
                  <p className="text-xs sm:text-sm text-[#54708C] mt-1.5 max-w-md mx-auto leading-relaxed">
                    歡迎前往成員介紹查看「涼海璃うみり」與「稚静•シリウス」的帳號主頁。
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleSwitchNavTab('curators')}
                      className="min-h-[44px] px-5 py-2 rounded-xl bg-[#2E95DF] hover:bg-[#1676BF] text-white text-xs font-medium transition-colors"
                    >
                      前往成員介紹
                    </button>
                    {activeCuratorFilter && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCuratorFilter(null);
                        }}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-[#E7F4FE] text-[#1676BF] text-xs font-medium hover:bg-[#CCE7FC] transition-colors"
                      >
                        重設篩選條件
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {filteredPosts.map((post) => {
                    const curator =
                      CURATORS.find((c) => c.id === post.curatorId) ?? CURATORS[0];
                    return (
                      <FeedPostCard
                        key={post.id}
                        post={post}
                        curator={curator}
                        isLiked={likedPostIds.includes(post.id)}
                        isSaved={savedPostIds.includes(post.id)}
                        onToggleLike={handleToggleLike}
                        onToggleSave={handleToggleSave}
                        onOpenDetail={setDetailPostId}
                        onOpenCurator={handleOpenMemberProfile}
                      />
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Sidebar (Desktop) */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">

              {/* Member Accounts Quick List */}
              <div className="bg-white border border-[#D4E9FA] rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-display font-bold text-base text-[#162C42]">
                    論壇成員帳號
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleSwitchNavTab('curators')}
                    className="text-xs font-medium text-[#1676BF] hover:underline"
                  >
                    成員介紹
                  </button>
                </div>
                <div className="divide-y divide-[#EDF6FD]">
                  {prioritizedCurators.map((member) => {
                    const isFollowed = followedMemberIds.includes(member.id);
                    return (
                      <div
                        key={member.id}
                        className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => handleOpenMemberProfile(member.id)}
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
                          onClick={() => handleOpenMemberProfile(member.id)}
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
        ) : activeTab === 'official' ? (
          <OfficialInfoView
            posts={INITIAL_POSTS}
            curators={CURATORS}
            likedPostIds={likedPostIds}
            savedPostIds={savedPostIds}
            followedMemberIds={followedMemberIds}
            onToggleLike={handleToggleLike}
            onToggleSave={handleToggleSave}
            onOpenDetail={setDetailPostId}
            onOpenMember={handleOpenMemberProfile}
            onGoToFeed={() => handleSwitchNavTab('feed')}
            onGoToMembers={() => handleSwitchNavTab('curators')}
          />
        ) : activeTab === 'curators' ? (
          <CuratorsDirectoryView
            curators={CURATORS}
            posts={INITIAL_POSTS}
            followedMemberIds={followedMemberIds}
            onOpenMember={handleOpenMemberProfile}
            onToggleFollow={handleToggleFollow}
          />
        ) : (
          <SavedCollectionView
            posts={INITIAL_POSTS}
            curators={CURATORS}
            likedPostIds={likedPostIds}
            followedMemberIds={followedMemberIds}
            onOpenPost={setDetailPostId}
            onToggleLike={handleToggleLike}
            onClearAllLiked={handleClearAllLiked}
            onOpenMember={handleOpenMemberProfile}
            onToggleFollow={handleToggleFollow}
            onGoToFeed={() => handleSwitchNavTab('feed')}
          />
        )}

        {/* Quiet Editorial Footer */}
        <footer className="mt-12 pt-6 border-t border-[#D4E9FA] text-xs text-[#6E8AA6] flex flex-col items-start gap-1">
          <span>保持可愛大論壇V0.0.01</span>
          <a
            href="https://keepcute-anime.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1676BF] hover:underline font-mono"
          >
            keepcute-anime.vercel.app
          </a>
        </footer>
      </main>

      {/* Mobile Fixed Bottom Tab Bar (Thumb Zone) */}
      <nav
        aria-label="行動版底部導覽"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-white/92 backdrop-blur-md border-t border-[#D4E9FA] grid grid-cols-4 items-center"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSwitchNavTab(item.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                isActive ? 'text-[#1676BF]' : 'text-[#54708C]'
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-medium tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Interactive Modals */}
      <StoryViewerModal
        stories={ANGEL_STORIES}
        activeStoryId={activeStoryId}
        curators={CURATORS}
        onSelectStory={handleSelectStory}
        onClose={() => setActiveStoryId(null)}
        onOpenPost={setDetailPostId}
      />

      <PostDetailModal
        post={detailPost}
        curator={detailCurator}
        isLiked={detailPost ? likedPostIds.includes(detailPost.id) : false}
        isSaved={detailPost ? savedPostIds.includes(detailPost.id) : false}
        onClose={() => setDetailPostId(null)}
        onToggleLike={handleToggleLike}
        onToggleSave={handleToggleSave}
        onOpenCurator={handleOpenMemberProfile}
      />
    </div>
  );
}
