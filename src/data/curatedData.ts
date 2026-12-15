import { AngelStory, CuratedPost, CuratorProfile, PostChannel } from '../types';

export const CHANNELS: PostChannel[] = [
  '全部動態',
  '穿搭制服',
  '水色房間',
  '甜品喫茶',
  '小物收藏',
];

export const CURATORS: CuratorProfile[] = [
  {
    id: 'umiri',
    name: '涼海璃うみり',
    handle: 'umiri.suzuumi',
    group: 'leader',
    role: '團長 / 製作人',
    bio: '「保持可愛大計畫」製作人\n遜砲擔當/酸欠像素偶像居酒屋 店長',
    mbtiOrTrait: '•まとめ役担当•',
    avatarUrl: '/assets/aistudio/20261128_20261012_204107_0000_2_6e05e71f.jpg',
    curatedSince: '創始成員 · 2026',
  },
  {
    id: 'shizuka',
    name: '稚静•シリウス',
    handle: 'wakusei_sirius',
    group: 'trainee',
    role: '練習生',
    bio: '',
    mbtiOrTrait: '•天狼嗷嗷叫•',
    avatarUrl: '/src/assets/images/avatar_curator_sora_1797223456408.jpg',
    curatedSince: '一期練習生 · 2026',
  },
  {
    id: 'sanketsu',
    name: '酸欠像素偶像居酒屋',
    handle: 'sanketsu.idol.osi',
    group: 'group',
    role: '團體帳號',
    bio: '',
    avatarMotif: 'soda',
    curatedSince: '團體帳號 · 2026',
  },
];

export const INITIAL_POSTS: CuratedPost[] = [
  {
    id: 'umiri-post-2',
    curatorId: 'umiri',
    caption: '乃哥的簽名 GET!!!!!\n#涼海璃うみり#徐乃麟',
    publishedLabel: '剛剛',
    imageUrl: '/assets/aistudio/PXL_20261214_054418815_143a363f.jpg',
    squareCrop: true,
    imagePosition: '50% 34%',
    initialLikes: 0,
  },
  {
    id: 'umiri-post-1',
    curatorId: 'umiri',
    caption:
      '因為META真的太爛了 所以我們做了這個網站（幾乎都是我做的）\n圖文不符的某些東西🤣\n#涼海璃うみり',
    publishedLabel: '1 小時前',
    imageUrl: '/assets/aistudio/PXL_20261214_035308095_ec7e4e1e.jpg',
    squareCrop: true,
    initialLikes: 0,
  },
];

export const ANGEL_STORIES: AngelStory[] = [];
