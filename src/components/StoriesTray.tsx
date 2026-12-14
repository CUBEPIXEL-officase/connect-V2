import React from 'react';
import { AngelStory, CuratorProfile } from '../types';
import { AvatarView } from './AvatarView';

export function StoriesTray({
  stories,
  curators,
  viewedStoryIds,
  onSelectStory,
}: {
  stories: AngelStory[];
  curators: CuratorProfile[];
  viewedStoryIds: string[];
  onSelectStory: (storyId: string) => void;
}) {
  return (
    <section
      aria-label="駐站天使限時精選"
      className="bg-white border border-[#D4E9FA] rounded-2xl px-4 py-3.5"
    >
      <div className="flex items-center justify-between mb-2.5 px-1">
        <h2 className="text-xs font-medium text-[#54708C]">今日天使快報 · 點擊瀏覽</h2>
        <span className="text-xs text-[#6E8AA6] tabular-nums">
          {stories.length} 則限時特輯
        </span>
      </div>
      <div className="flex items-start gap-4 overflow-x-auto scrollbar-hide pb-1">
        {stories.map((story) => {
          const curator = curators.find((c) => c.id === story.curatorId) ?? curators[0];
          const isViewed = viewedStoryIds.includes(story.id);
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => onSelectStory(story.id)}
              className="group flex flex-col items-center gap-1.5 min-w-[74px] max-w-[82px] min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E95DF] rounded-xl py-1 transition-transform active:scale-[0.97]"
            >
              <AvatarView
                curator={curator}
                size="lg"
                hasStoryRing
                isViewed={isViewed}
              />
              <span
                className={`text-xs leading-tight text-center truncate w-full ${
                  isViewed ? 'text-[#6E8AA6]' : 'text-[#162C42] font-medium'
                } group-hover:text-[#1676BF] transition-colors`}
              >
                {story.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
