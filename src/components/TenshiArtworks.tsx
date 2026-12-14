import React from 'react';
import { EditorialArtworkId } from '../types';

export function AngelWingMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M15.5 11.5C12.2 11.5 7.4 9.5 3.5 5.2C2.8 4.4 3.4 3.2 4.4 3.6C7.6 4.9 10.6 5.6 13.8 5.6C10.9 4.5 8.5 3.1 6.7 1.7C6.1 1.2 6.6 0.2 7.4 0.5C11.1 1.8 14.5 4.2 16.5 8.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.8 13.5C12.8 14.3 9.2 14.1 6.2 12.2C5.6 11.8 6.1 10.9 6.8 11.1C9.4 11.9 11.9 12.1 14.5 11.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M20.5 11.5C23.8 11.5 28.6 9.5 32.5 5.2C33.2 4.4 32.6 3.2 31.6 3.6C28.4 4.9 25.4 5.6 22.2 5.6C25.1 4.5 27.5 3.1 29.3 1.7C29.9 1.2 29.4 0.2 28.6 0.5C24.9 1.8 21.5 4.2 19.5 8.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.2 13.5C23.2 14.3 26.8 14.1 29.8 12.2C30.4 11.8 29.9 10.9 29.2 11.1C26.6 11.9 24.1 12.1 21.5 11.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="18" cy="10.5" r="2.2" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

export function VerifiedAngelBadge({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="編輯部認證駐站天使"
    >
      <circle cx="10" cy="10" r="8.5" fill="#2E95DF" />
      <path
        d="M6.7 10.3L8.9 12.5L13.5 7.8"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CuratorMotifAvatar({
  motif,
  name,
  sizeClass = 'w-10 h-10',
}: {
  motif?: 'wing' | 'soda';
  name: string;
  sizeClass?: string;
}) {
  return (
    <div
      className={`${sizeClass} rounded-full bg-gradient-to-br from-[#E7F4FE] via-[#FFFFFF] to-[#CCE7FC] border border-[#A1D4F9] flex items-center justify-center text-[#1676BF] shrink-0`}
      aria-label={name}
    >
      {motif === 'soda' ? (
        <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5" aria-hidden="true">
          <path
            d="M9 10H19L17.8 22.5C17.7 23.3 17 24 16.1 24H11.9C11 24 10.3 23.3 10.2 22.5L9 10Z"
            fill="#A1D4F9"
            fillOpacity="0.45"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="14" cy="9.5" r="3.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.4" />
          <path d="M16.5 4.5L14.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : (
        <AngelWingMark className="w-6 h-4" />
      )}
    </div>
  );
}

export function EditorialArtworkVisual({
  artworkId,
  compact = false,
}: {
  artworkId: EditorialArtworkId;
  compact?: boolean;
}) {
  if (artworkId === 'palette-lookbook') {
    const swatches = [
      { hex: '#F4FAFF', name: '雪羽純白', ratio: '55%' },
      { hex: '#CCE7FC', name: '晴空淡藍', ratio: '25%' },
      { hex: '#A1D4F9', name: '冰晶水色', ratio: '15%' },
      { hex: '#2E95DF', name: '天使焦點', ratio: '5%' },
    ];
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#F4FAFF] via-[#E7F4FE] to-[#D8EEFD] p-5 sm:p-8 flex flex-col justify-between select-none relative overflow-hidden">
        <div className="flex items-center justify-between text-xs text-[#54708C]">
          <span className="font-mono tracking-tight">MIZUIRO ARCHIVE · 2026</span>
          <AngelWingMark className="w-7 h-4 text-[#2E95DF]" />
        </div>

        <div className={compact ? 'my-3' : 'my-6'}>
          <p className="text-xs text-[#1676BF] font-medium mb-1">編輯部配色提案</p>
          <h3
            className={`font-display font-bold text-[#162C42] leading-snug ${
              compact ? 'text-base' : 'text-xl sm:text-2xl'
            }`}
          >
            天使界隈水色比例手冊
          </h3>
          {!compact && (
            <p className="text-xs sm:text-sm text-[#54708C] mt-1.5 max-w-md">
              以純白為基底保留呼吸感，將高彩度水色集中在緞帶、耳機與壓克力飾品。
            </p>
          )}
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {swatches.map((s) => (
            <div
              key={s.hex}
              className="bg-white/90 border border-[#CCE7FC] rounded-xl p-2 sm:p-2.5 flex flex-col justify-between"
            >
              <div
                className="w-full h-8 sm:h-12 rounded-lg border border-[#D4E9FA]"
                style={{ backgroundColor: s.hex }}
              />
              {!compact && (
                <div className="mt-2">
                  <div className="text-xs font-medium text-[#162C42] truncate">{s.name}</div>
                  <div className="text-[11px] font-mono text-[#54708C] tabular-nums">{s.ratio}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // sleep-playlist artwork
  const tracks = [
    { no: '01', title: '雲朵窗邊的風鈴聲', length: '03:18' },
    { no: '02', title: '藍白蘇打氣泡碎裂', length: '02:54' },
    { no: '03', title: '凌晨兩點的羽絨被', length: '04:06' },
    { no: '04', title: '玻璃珠與銀色項鍊', length: '03:41' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-b from-[#FFFFFF] via-[#F0F8FF] to-[#DFF0FD] p-5 sm:p-8 flex flex-col justify-between select-none relative overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-[#54708C]">CLOUD RADIO · SIDE A</span>
        <span className="text-xs text-[#1676BF] font-medium">夜間純白歌單</span>
      </div>

      <div className={`flex items-center gap-4 ${compact ? 'my-2' : 'my-4'}`}>
        <div
          className={`${
            compact ? 'w-12 h-12' : 'w-16 h-16 sm:w-20 sm:h-20'
          } rounded-full bg-gradient-to-tr from-[#CCE7FC] via-[#FFFFFF] to-[#A1D4F9] border border-[#A1D4F9] flex items-center justify-center shrink-0 shadow-sm`}
        >
          <div className="w-5 h-5 rounded-full bg-[#F4FAFF] border border-[#6AB8F4]" />
        </div>
        <div className="min-w-0">
          <h3
            className={`font-display font-bold text-[#162C42] truncate ${
              compact ? 'text-base' : 'text-lg sm:text-xl'
            }`}
          >
            純白房間的夜間旋律
          </h3>
          {!compact && (
            <p className="text-xs sm:text-sm text-[#54708C] mt-0.5">
              蒼空 Sora 選曲 · 適合搭配日記與熱牛奶
            </p>
          )}
        </div>
      </div>

      {!compact && (
        <div className="bg-white/85 border border-[#CCE7FC] rounded-xl divide-y divide-[#E7F4FE]">
          {tracks.map((track) => (
            <div
              key={track.no}
              className="flex items-center justify-between px-3.5 py-2 text-xs sm:text-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[#6E8AA6] tabular-nums">{track.no}</span>
                <span className="text-[#162C42] font-medium truncate">{track.title}</span>
              </div>
              <span className="font-mono text-[#54708C] tabular-nums shrink-0 ml-2">
                {track.length}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function PostMediaDisplay({
  imageUrl,
  artworkId,
  alt,
  compact = false,
  imagePosition,
}: {
  imageUrl?: string;
  artworkId?: EditorialArtworkId;
  alt: string;
  compact?: boolean;
  imagePosition?: string;
}) {
  const [imgFailed, setImgFailed] = React.useState(false);

  if (artworkId) {
    return <EditorialArtworkVisual artworkId={artworkId} compact={compact} />;
  }

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        style={imagePosition ? { objectPosition: imagePosition } : undefined}
        className="w-full h-full object-cover select-none"
      />
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#E7F4FE] to-[#CCE7FC] flex flex-col items-center justify-center p-6 text-center text-[#1676BF]">
      <AngelWingMark className="w-10 h-6 mb-2" />
      <p className="text-sm font-medium text-[#162C42] line-clamp-2">{alt}</p>
    </div>
  );
}
