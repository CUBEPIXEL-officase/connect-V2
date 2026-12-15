export type PostChannel = '全部動態' | '穿搭制服' | '水色房間' | '甜品喫茶' | '小物收藏';

export type NavTab = 'feed' | 'official' | 'curators' | 'liked';

export type EditorialArtworkId = 'palette-lookbook' | 'sleep-playlist';

export type MemberGroup = 'leader' | 'trainee' | 'group';

export interface CuratorProfile {
  id: string;
  name: string;
  handle: string;
  group: MemberGroup;
  role: string;
  bio: string;
  mbtiOrTrait?: string;
  avatarUrl?: string;
  avatarMotif?: 'wing' | 'soda';
  curatedSince: string;
}

export interface CuratedPost {
  id: string;
  curatorId: string;
  channel?: Exclude<PostChannel, '全部動態'>;
  title?: string;
  caption: string;
  publishedLabel: string;
  locationLabel?: string;
  imageUrl?: string;
  squareCrop?: boolean;
  imagePosition?: string;
  artworkId?: EditorialArtworkId;
  initialLikes: number;
}

export interface AngelStory {
  id: string;
  curatorId: string;
  label: string;
  publishedLabel: string;
  headline: string;
  note: string;
  imageUrl?: string;
  artworkId?: EditorialArtworkId;
  linkedPostId?: string;
}
