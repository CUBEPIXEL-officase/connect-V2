import React from 'react';
import { Lock } from 'lucide-react';
import { AngelWingMark } from './TenshiArtworks';

export function OfficialInfoView({
  onGoToFeed,
  onGoToMembers,
}: {
  onGoToFeed: () => void;
  onGoToMembers: () => void;
}) {
  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#D4E9FA] rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2 text-[#1676BF] text-xs font-medium mb-1">
          <AngelWingMark className="w-5 h-3.5" />
          <span>OFFICIAL DISPATCH</span>
        </div>
        <h1 className="font-display font-bold text-2xl text-[#162C42]">
          官方資訊區
        </h1>
        <p className="text-xs sm:text-sm text-[#54708C] mt-1">
          集中發佈「保持可愛大論壇」官方活動日程與企劃情報
        </p>
      </div>

      <div className="bg-white border border-[#D4E9FA] rounded-3xl p-10 sm:p-14 text-center">
        <div className="w-14 h-14 rounded-full bg-[#E7F4FE] border border-[#CCE7FC] text-[#2E95DF] mx-auto flex items-center justify-center mb-4">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="font-display font-bold text-xl text-[#162C42]">
          官方資訊區（暫時不開放）
        </h2>
        <p className="text-sm text-[#54708C] mt-2 max-w-md mx-auto leading-relaxed">
          此區域目前正在整理與籌備中，暫時尚未對外開放瀏覽，請期待後續正式上線通知。
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onGoToFeed}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#2E95DF] hover:bg-[#1676BF] text-white text-xs font-medium transition-colors"
          >
            回到精選動態
          </button>
          <button
            type="button"
            onClick={onGoToMembers}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#E7F4FE] hover:bg-[#CCE7FC] text-[#1676BF] text-xs font-medium transition-colors"
          >
            瀏覽成員介紹
          </button>
        </div>
      </div>
    </section>
  );
}
