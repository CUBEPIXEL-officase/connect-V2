import React from 'react';
import { CuratorProfile } from '../types';
import { CuratorMotifAvatar } from './TenshiArtworks';

export function AvatarView({
  curator,
  size = 'md',
  hasStoryRing = false,
  isViewed = false,
}: {
  curator: CuratorProfile;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  hasStoryRing?: boolean;
  isViewed?: boolean;
}) {
  const [failed, setFailed] = React.useState(false);

  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };

  const inner =
    curator.avatarUrl && !failed ? (
      <img
        src={curator.avatarUrl}
        alt={curator.name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${sizeMap[size]} rounded-full object-cover bg-[#E7F4FE]`}
      />
    ) : (
      <CuratorMotifAvatar
        motif={curator.avatarMotif}
        name={curator.name}
        sizeClass={sizeMap[size]}
      />
    );

  if (!hasStoryRing) {
    return (
      <div className="rounded-full border border-[#CCE7FC] p-[1px] bg-white shrink-0">
        {inner}
      </div>
    );
  }

  return (
    <div
      className={`rounded-full p-[2.5px] shrink-0 transition-colors ${
        isViewed
          ? 'bg-[#CCE7FC]'
          : 'bg-gradient-to-tr from-[#2E95DF] via-[#6AB8F4] to-[#A1D4F9]'
      }`}
    >
      <div className="rounded-full bg-white p-[2px]">{inner}</div>
    </div>
  );
}
