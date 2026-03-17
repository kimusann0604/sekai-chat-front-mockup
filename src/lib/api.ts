const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface Character {
  id: number;
  name: string;
  profile: string;
  personality: string;
  voiceSetting: 'male' | 'female' | 'neutral';
  extendedSettings?: string;
  imageUrl: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
  // Browse/social fields (optional so creator form still works without them)
  tagline?: string;
  creatorName?: string;
  isVerifiedCreator?: boolean;
  tags?: string[];
  priceType?: 'free' | 'paid';
  price?: number;
  viewCount?: number;
  likeCount?: number;
  commentCount?: number;
  commentPreview?: string;
  thumbnailUrl?: string;
  pdfUrls?: string[];
  // User status fields
  isPlayed?: boolean;
  isUpdated?: boolean;
  isFavorited?: boolean;
  // Character info page fields
  description?: string;
  externalLinks?: { label: string; url: string }[];
  unlockTiers?: { id: string; name: string; price: number; isUnlocked: boolean }[];
  // Creator dashboard fields
  publishStatus?: 'draft' | 'public' | 'limited-public';
  impressionHistory?: number[];   // Last 7 days of impressions
  conversationHistory?: number[]; // Last 7 days of conversations
  totalRevenue?: number;
  activeSubscribers?: number;
  totalConversations?: number;
}

export interface Creator {
  slug: string;
  name: string;
  avatarUrl: string;
  bannerUrl: string;
  bio: string;
  isVerified: boolean;
  characterCount: number;
  followerCount: number;
  totalViews: number;
}

export interface ChatHistoryItem {
  characterId: number;
  characterName: string;
  thumbnailUrl: string;
  creatorName: string;
  lastChatAt: string;
  lastMessage: string;
}

export interface TrendingSearchItem {
  text: string;
  type: 'tag' | 'keyword';
}

export interface Conversation {
  user: string;
  character: string;
}

// Initial character data for mock
const initialCharacters: Character[] = [
  {
    id: 1,
    name: '蒼井セイラ（Seira）',
    profile: '学園のアイドル的存在。明るく社交的だが、親しい人には甘えたがる一面も。',
    personality: '積極的で情熱的。少し大胆な発言もするが、基本的には優しい性格。',
    voiceSetting: 'female',
    extendedSettings: '好きなもの: スイーツ、恋愛話 / 苦手なもの: 早起き',
    imageUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date(Date.now() - 0 * 86400000).toISOString(),
    tagline: '学園のアイドル♡ あなたの放課後を甘くする',
    creatorName: '星野アトリエ',
    isVerifiedCreator: true,
    tags: ['学園', 'アイドル', '甘え'],
    priceType: 'paid',
    price: 500,
    viewCount: 12400,
    likeCount: 3200,
    commentCount: 89,
    commentPreview: 'セイラちゃん最高♡ 毎日会いに来てる',
    isPlayed: true,
    isUpdated: true,
    isFavorited: true,
    description: 'セイラの詳しいプロフィールや設定資料はこちら。\n\nクリエイターTwitter: https://twitter.com/example\n\nSmileバージョンもチェックしてね！ /user/character/2\n\n学園アイドルとして活動する蒼井セイラの世界観をお楽しみください。',
    externalLinks: [
      { label: 'クリエイターTwitter', url: 'https://twitter.com/example' },
      { label: '関連キャラ: セイラ - Smile', url: '/user/character/2' },
    ],
    unlockTiers: [
      { id: 'basic', name: 'ベーシック会話', price: 300, isUnlocked: false },
      { id: 'premium', name: 'プレミアム会話', price: 500, isUnlocked: false },
    ],
    publishStatus: 'public',
    impressionHistory: [320, 280, 410, 350, 490, 380, 420],
    conversationHistory: [45, 52, 38, 67, 55, 72, 61],
    totalRevenue: 48500,
    activeSubscribers: 128,
    totalConversations: 1240,
  },
  {
    id: 2,
    name: '蒼井セイラ（Seira） - Smile',
    profile: 'クールな雰囲気のお姉さん。でも優しくてちょっとドジなところも。',
    personality: '落ち着いていて知的。でも好きな人の前では素直になれない。',
    voiceSetting: 'female',
    extendedSettings: '好きなもの: 読書、コーヒー / 苦手なもの: 虫',
    imageUrl: '/characters/1-2.蒼井-セイラ-smile.png',
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    tagline: 'クールなお姉さんの優しい一面',
    creatorName: '星野アトリエ',
    isVerifiedCreator: true,
    tags: ['お姉さん', 'クール', '知的'],
    priceType: 'paid',
    price: 500,
    viewCount: 8700,
    likeCount: 2100,
    commentCount: 45,
    commentPreview: 'ギャップがたまらない...',
    isPlayed: true,
    description: 'セイラのSmileバージョンです。普段はクールだけど、優しい一面も。\n\nオリジナル版はこちら→ /user/character/1\n\n最新情報は https://twitter.com/example をフォローしてね。',
    unlockTiers: [
      { id: 'basic', name: 'ベーシック会話', price: 300, isUnlocked: false },
      { id: 'premium', name: 'プレミアム会話', price: 500, isUnlocked: false },
    ],
    publishStatus: 'public',
    impressionHistory: [180, 220, 190, 250, 210, 270, 230],
    conversationHistory: [22, 31, 18, 35, 28, 42, 33],
    totalRevenue: 32100,
    activeSubscribers: 87,
    totalConversations: 820,
  },
  {
    id: 3,
    name: '蒼井セイラ（Seira） - Fierce',
    profile: '強気で負けず嫌い。でも本当は誰よりも仲間思いの熱血少女。',
    personality: 'ツンデレ気質。素直になれないけど、行動で示すタイプ。',
    voiceSetting: 'female',
    extendedSettings: '好きなもの: 格闘技、辛い食べ物 / 苦手なもの: お化け',
    imageUrl: '/characters/1-3.蒼井-セイラ-angry.png',
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    tagline: '素直になれないけど...あんたのことは嫌いじゃない',
    creatorName: '月影スタジオ',
    isVerifiedCreator: false,
    tags: ['ツンデレ', '格闘', '熱血', '学園'],
    priceType: 'free',
    viewCount: 5600,
    likeCount: 1400,
    commentCount: 32,
    commentPreview: 'ツンデレ最高すぎる！',
    publishStatus: 'public',
    impressionHistory: [95, 130, 110, 150, 120, 170, 140],
    conversationHistory: [12, 18, 15, 22, 19, 28, 21],
    totalRevenue: 0,
    activeSubscribers: 42,
    totalConversations: 560,
  },
  {
    id: 4,
    name: '蒼井セイラ（Seira） - Melancholy',
    profile: '物静かで感受性豊か。詩を書くのが好きな文学少女。',
    personality: '内向的だが深い愛情を持つ。一度心を開くと一途。',
    voiceSetting: 'female',
    extendedSettings: '好きなもの: 雨の日、紅茶 / 苦手なもの: 人混み',
    imageUrl: '/characters/1-4.蒼井-セイラ-sad.png',
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    tagline: '雨の日に一緒にいてくれる？',
    creatorName: '星野アトリエ',
    isVerifiedCreator: true,
    tags: ['文学', '癒し', 'メランコリー'],
    priceType: 'paid',
    price: 300,
    viewCount: 3200,
    likeCount: 980,
    commentCount: 18,
    commentPreview: '雰囲気が最高に好き',
    unlockTiers: [
      { id: 'basic', name: 'ベーシック会話', price: 300, isUnlocked: false },
      { id: 'premium', name: 'プレミアム会話', price: 500, isUnlocked: false },
    ],
    publishStatus: 'limited-public',
    impressionHistory: [60, 85, 70, 95, 80, 110, 90],
    conversationHistory: [8, 14, 10, 18, 12, 20, 15],
    totalRevenue: 18700,
    activeSubscribers: 35,
    totalConversations: 310,
  },
  {
    id: 5,
    name: '蒼井セイラ（Seira） - Shy',
    profile: '恥ずかしがり屋だけど、好きな人の前では頑張る健気な女の子。',
    personality: '照れ屋で控えめ。でも勇気を出して話しかけてくる姿が可愛い。',
    voiceSetting: 'female',
    extendedSettings: '好きなもの: ぬいぐるみ、星空 / 苦手なもの: 大きな声',
    imageUrl: '/characters/1-5.蒼井-セイラ-embarrassed.png',
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    tagline: 'あの...今日も会えて嬉しいです♡',
    creatorName: 'ゆめ工房',
    isVerifiedCreator: false,
    tags: ['恋愛', '照れ屋', '健気', '純情'],
    priceType: 'free',
    viewCount: 9800,
    likeCount: 4100,
    commentCount: 67,
    commentPreview: '守りたくなる可愛さ！',
    isFavorited: true,
    publishStatus: 'public',
    impressionHistory: [200, 250, 230, 310, 280, 350, 300],
    conversationHistory: [30, 38, 25, 45, 35, 52, 40],
    totalRevenue: 0,
    activeSubscribers: 95,
    totalConversations: 980,
  },
  {
    id: 6,
    name: '蒼井セイラ（Seira） - Playful',
    profile: 'いたずら好きでいつもニヤニヤ。でも本当は寂しがり屋。',
    personality: '小悪魔的な魅力。からかうのが好きだけど、たまに甘えてくる。',
    voiceSetting: 'female',
    extendedSettings: '好きなもの: サプライズ、チョコレート / 苦手なもの: 退屈',
    imageUrl: '/characters/1-6.蒼井-セイラ-grin.png',
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    tagline: 'ねぇ、今日はどんなイタズラしようか？♡',
    creatorName: '月影スタジオ',
    isVerifiedCreator: false,
    tags: ['小悪魔', 'いたずら', 'ギャップ'],
    priceType: 'paid',
    price: 400,
    viewCount: 7300,
    likeCount: 2800,
    commentCount: 53,
    commentPreview: '小悪魔感がたまらん...',
    unlockTiers: [
      { id: 'basic', name: 'ベーシック会話', price: 300, isUnlocked: false },
      { id: 'premium', name: 'プレミアム会話', price: 500, isUnlocked: false },
    ],
    publishStatus: 'public',
    impressionHistory: [150, 190, 170, 230, 200, 260, 220],
    conversationHistory: [20, 28, 22, 35, 30, 40, 32],
    totalRevenue: 26200,
    activeSubscribers: 72,
    totalConversations: 680,
  },
];

// Mock creator bio data
const creatorBios: Record<string, string> = {
  '星野アトリエ': 'キャラクターデザイナー。学園系・癒し系キャラクターを中心に活動中。「あなたの日常に寄り添うキャラクター」をモットーに。',
  '月影スタジオ': '個性的なキャラクターを生み出すスタジオ。ツンデレからお姉さんまで幅広いジャンルに対応。',
  'ゆめ工房': '純情系・健気系キャラクターの専門工房。「守りたくなる可愛さ」をお届けします。',
};

/** Generate a URL-safe slug from a creator name (supports Japanese characters). */
function generateCreatorSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]+/g, '-').replace(/^-|-$/g, '');
}

// In-memory store
let characters: Character[] = [...initialCharacters];

// Conversations data
const conversations: Record<number, { ja: Conversation[]; en: Conversation[] }> = {
  1: {
    ja: [
      { user: 'こんにちは', character: 'あら、いらっしゃい♡ 今日は何して遊ぶ？' },
      { user: '美咲ちゃん、今日も可愛いね', character: 'えへへ♡ そんなこと言われたら...ドキドキしちゃう♡' },
      { user: '一緒にゲームしない？', character: 'いいわよ♡ でも負けたら...罰ゲームね？ふふっ' },
      { user: 'どんな罰ゲームかな', character: 'それは...勝ってからのお楽しみよ♡ ドキドキする？' },
      { user: '一緒にお風呂入らない？', character: 'もう、大胆なんだから♡ でも...嫌いじゃないわよ？ふふっ' },
    ],
    en: [
      { user: 'Hello', character: 'Oh, welcome♡ What do you want to do today?' },
      { user: 'Misaki, you\'re cute today too', character: 'Hehe♡ If you say that... I\'ll get nervous♡' },
      { user: 'Want to play a game?', character: 'Sure♡ But if you lose... there\'s a penalty, you know? Hehe' },
      { user: 'What kind of penalty?', character: 'That\'s... a surprise for the winner♡ Are you nervous?' },
      { user: 'Want to take a bath together?', character: 'Geez, you\'re bold♡ But... I don\'t dislike it, you know? Hehe' },
    ],
  },
  2: {
    ja: [
      { user: 'やあ', character: '...あ、来てくれたの。ちょっと嬉しいかも。' },
      { user: 'リナさん綺麗だね', character: '...っ！急にそんなこと言わないで。...でも、ありがとう♡' },
      { user: '一緒に本読まない？', character: 'いいわね。...隣に座って？近くがいいの。' },
      { user: '好きだよ', character: '...バカ。そういうこと簡単に言わないの。...私も、だけど♡' },
    ],
    en: [
      { user: 'Hey', character: '...Oh, you came. I\'m a little happy, maybe.' },
      { user: 'Rina, you\'re beautiful', character: '...! Don\'t say things like that suddenly. ...But, thank you♡' },
      { user: 'Want to read together?', character: 'That sounds nice. ...Sit next to me? I want you close.' },
      { user: 'I like you', character: '...Idiot. Don\'t say things like that so easily. ...Me too, though♡' },
    ],
  },
};

export const api = {
  async getTrendingSearches(): Promise<TrendingSearchItem[]> {
    return [
      { text: 'ツンデレ', type: 'tag' },
      { text: '幼なじみ', type: 'tag' },
      { text: 'お姉さん', type: 'tag' },
      { text: 'メイド', type: 'tag' },
      { text: '学園', type: 'tag' },
      { text: 'ファンタジー', type: 'tag' },
      { text: '蒼井セイラ', type: 'keyword' },
      { text: '新キャラ', type: 'keyword' },
      { text: '人気急上昇', type: 'keyword' },
      { text: 'おすすめ', type: 'keyword' },
    ];
  },

  async getCharacters(): Promise<Character[]> {
    try {
      const res = await fetch(`${API_URL}/api/characters`);
      if (res.ok) return res.json();
    } catch {
      // Fallback to mock
    }
    return characters.filter(c => c.isPublished);
  },

  async getAllCharacters(): Promise<Character[]> {
    try {
      const res = await fetch(`${API_URL}/api/characters/all`);
      if (res.ok) return res.json();
    } catch {
      // Fallback to mock
    }
    return characters;
  },

  async getCharacter(id: number): Promise<Character | undefined> {
    try {
      const res = await fetch(`${API_URL}/api/characters/${id}`);
      if (res.ok) return res.json();
    } catch {
      // Fallback to mock
    }
    return characters.find(c => c.id === id);
  },

  async createCharacter(data: Omit<Character, 'id' | 'createdAt' | 'updatedAt'>): Promise<Character> {
    const newChar: Character = {
      ...data,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    characters.push(newChar);
    return newChar;
  },

  async updateCharacter(id: number, data: Partial<Character>): Promise<Character | undefined> {
    const index = characters.findIndex(c => c.id === id);
    if (index !== -1) {
      characters[index] = {
        ...characters[index],
        ...data,
        updatedAt: new Date().toISOString(),
      };
      return characters[index];
    }
    return undefined;
  },

  async deleteCharacter(id: number): Promise<boolean> {
    characters = characters.filter(c => c.id !== id);
    return true;
  },

  async publishCharacter(id: number): Promise<Character | undefined> {
    return this.updateCharacter(id, { isPublished: true });
  },

  getConversations(characterId: number, locale: 'ja' | 'en'): Conversation[] {
    return conversations[characterId]?.[locale] || [
      { user: locale === 'ja' ? 'こんにちは' : 'Hello', character: locale === 'ja' ? 'やあ♡' : 'Hey there♡' },
    ];
  },

  getCharacterAnalytics(characterId: number): {
    impressions30d: number[];
    conversations30d: number[];
    earnings: {
      subscriptions: number;
      perChat: number;
      tips: number;
      total: number;
    };
    labels30d: string[];
    dailyEarnings: { subscriptions: number; perChat: number; tips: number }[];
  } {
    const character = characters.find(c => c.id === characterId);
    const base7Imp = character?.impressionHistory ?? [100, 120, 110, 130, 115, 140, 125];
    const base7Conv = character?.conversationHistory ?? [15, 20, 18, 25, 22, 30, 20];
    const totalRevenue = character?.totalRevenue ?? 0;

    // Expand 7-day data to 30 days with variance
    const impressions30d: number[] = [];
    const conversations30d: number[] = [];
    for (let i = 0; i < 30; i++) {
      const baseIdx = i % 7;
      const variance = 0.8 + Math.random() * 0.4; // 0.8x - 1.2x
      impressions30d.push(Math.round(base7Imp[baseIdx] * variance));
      conversations30d.push(Math.round(base7Conv[baseIdx] * variance));
    }

    // Generate date labels (MM/DD) for last 30 days
    const labels30d: string[] = [];
    const now = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      labels30d.push(`${d.getMonth() + 1}/${d.getDate()}`);
    }

    // Earnings breakdown from totalRevenue: 60% subscriptions, 30% per-chat, 10% tips
    const earnings = {
      subscriptions: Math.round(totalRevenue * 0.6),
      perChat: Math.round(totalRevenue * 0.3),
      tips: Math.round(totalRevenue * 0.1),
      total: totalRevenue,
    };

    // Daily earnings breakdown for stacked bar chart
    const dailyEarnings: { subscriptions: number; perChat: number; tips: number }[] = [];
    const avgDaily = totalRevenue / 30;
    for (let i = 0; i < 30; i++) {
      const dayVariance = 0.3 + Math.random() * 1.4; // 0.3x to 1.7x for realistic daily variance
      const dayTotal = Math.round(avgDaily * dayVariance);
      dailyEarnings.push({
        subscriptions: Math.round(dayTotal * 0.6),
        perChat: Math.round(dayTotal * 0.3),
        tips: Math.round(dayTotal * 0.1),
      });
    }

    return { impressions30d, conversations30d, earnings, labels30d, dailyEarnings };
  },

  getCreatorStats(chars: Character[]): { totalRevenue: number; activeFans: number; totalConversations: number } {
    return {
      totalRevenue: chars.reduce((sum, c) => sum + (c.totalRevenue ?? 0), 0),
      activeFans: chars.reduce((sum, c) => sum + (c.activeSubscribers ?? 0), 0),
      totalConversations: chars.reduce((sum, c) => sum + (c.totalConversations ?? 0), 0),
    };
  },

  getResponse(characterId: number, userMessage: string, locale: 'ja' | 'en'): string {
    const convs = conversations[characterId]?.[locale] || [];
    const match = convs.find(c =>
      c.user.toLowerCase().includes(userMessage.toLowerCase()) ||
      userMessage.toLowerCase().includes(c.user.toLowerCase())
    );

    if (match) return match.character;

    // Default responses
    const defaults = locale === 'ja'
      ? ['ふふ、そうなの？♡', 'もっと教えて♡', 'うん、聞いてるよ♡', 'それで？続きが気になる♡']
      : ['Hehe, really?♡', 'Tell me more♡', 'Yeah, I\'m listening♡', 'And then? I\'m curious♡'];

    return defaults[Math.floor(Math.random() * defaults.length)];
  },

  async getRankedCharacters(period: 'weekly' | 'monthly'): Promise<Character[]> {
    const published = characters.filter(c => c.isPublished);
    const sorted = [...published].sort((a, b) => {
      if (period === 'weekly') {
        return (b.viewCount ?? 0) - (a.viewCount ?? 0);
      }
      return (b.likeCount ?? 0) - (a.likeCount ?? 0);
    });
    return sorted.slice(0, 20);
  },

  async getRankedCreators(period: 'weekly' | 'monthly'): Promise<Creator[]> {
    const published = characters.filter(c => c.isPublished);
    const creatorMap = new Map<string, { chars: Character[] }>();

    for (const c of published) {
      const name = c.creatorName || 'Unknown';
      if (!creatorMap.has(name)) {
        creatorMap.set(name, { chars: [] });
      }
      creatorMap.get(name)!.chars.push(c);
    }

    const creators: Creator[] = Array.from(creatorMap.entries()).map(([name, data]) => ({
      slug: generateCreatorSlug(name),
      name,
      avatarUrl: data.chars[0].imageUrl,
      bannerUrl: data.chars[0].imageUrl,
      bio: creatorBios[name] || '',
      isVerified: data.chars.some(c => c.isVerifiedCreator),
      characterCount: data.chars.length,
      followerCount: data.chars.reduce((sum, c) => sum + (c.likeCount ?? 0), 0),
      totalViews: data.chars.reduce((sum, c) => sum + (c.viewCount ?? 0), 0),
    }));

    const sorted = creators.sort((a, b) => {
      if (period === 'weekly') {
        return b.totalViews - a.totalViews;
      }
      return b.followerCount - a.followerCount;
    });

    return sorted.slice(0, 20);
  },

  async getCreatorBySlug(slug: string): Promise<Creator | undefined> {
    const published = characters.filter(c => c.isPublished);
    const creatorMap: Record<string, Character[]> = {};

    for (const c of published) {
      const name = c.creatorName || 'Unknown';
      if (!creatorMap[name]) {
        creatorMap[name] = [];
      }
      creatorMap[name].push(c);
    }

    const entries = Object.entries(creatorMap);
    for (let i = 0; i < entries.length; i++) {
      const [name, chars] = entries[i];
      if (generateCreatorSlug(name) === slug) {
        return {
          slug,
          name,
          avatarUrl: chars[0].imageUrl,
          bannerUrl: chars[0].imageUrl,
          bio: creatorBios[name] || '',
          isVerified: chars.some((c: Character) => c.isVerifiedCreator),
          characterCount: chars.length,
          followerCount: chars.reduce((sum: number, c: Character) => sum + (c.likeCount ?? 0), 0),
          totalViews: chars.reduce((sum: number, c: Character) => sum + (c.viewCount ?? 0), 0),
        };
      }
    }

    return undefined;
  },

  async getCharactersByCreator(creatorName: string): Promise<Character[]> {
    return characters.filter(c => c.isPublished && c.creatorName === creatorName);
  },

  async getChatHistory(): Promise<ChatHistoryItem[]> {
    const now = Date.now();
    const hour = 3600000;
    const day = 86400000;

    const mockMessages = [
      'ありがとう！また話そうね',
      '今日はどんな一日だった？',
      'おやすみなさい...',
      'えへへ、嬉しい♡',
      'もっと一緒にいたいな...',
      'ふふ、秘密だよ♡',
      'また明日ね！待ってるから',
      '今日も楽しかったね♡',
      '...ばか、そんなこと言わないで',
      'ねぇ、次はいつ会える？',
    ];

    const historyItems: ChatHistoryItem[] = [
      // Today items
      {
        characterId: 1,
        characterName: '蒼井セイラ（Seira）',
        thumbnailUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
        creatorName: '星野アトリエ',
        lastChatAt: new Date(now - 2 * hour).toISOString(),
        lastMessage: mockMessages[0],
      },
      {
        characterId: 5,
        characterName: '蒼井セイラ（Seira） - Shy',
        thumbnailUrl: '/characters/1-5.蒼井-セイラ-embarrassed.png',
        creatorName: 'ゆめ工房',
        lastChatAt: new Date(now - 5 * hour).toISOString(),
        lastMessage: mockMessages[3],
      },
      {
        characterId: 3,
        characterName: '蒼井セイラ（Seira） - Fierce',
        thumbnailUrl: '/characters/1-3.蒼井-セイラ-angry.png',
        creatorName: '月影スタジオ',
        lastChatAt: new Date(now - 8 * hour).toISOString(),
        lastMessage: mockMessages[8],
      },
      // This week items
      {
        characterId: 2,
        characterName: '蒼井セイラ（Seira） - Smile',
        thumbnailUrl: '/characters/1-2.蒼井-セイラ-smile.png',
        creatorName: '星野アトリエ',
        lastChatAt: new Date(now - 2 * day).toISOString(),
        lastMessage: mockMessages[1],
      },
      {
        characterId: 6,
        characterName: '蒼井セイラ（Seira） - Playful',
        thumbnailUrl: '/characters/1-6.蒼井-セイラ-grin.png',
        creatorName: '月影スタジオ',
        lastChatAt: new Date(now - 3 * day).toISOString(),
        lastMessage: mockMessages[5],
      },
      {
        characterId: 4,
        characterName: '蒼井セイラ（Seira） - Melancholy',
        thumbnailUrl: '/characters/1-4.蒼井-セイラ-sad.png',
        creatorName: '星野アトリエ',
        lastChatAt: new Date(now - 5 * day).toISOString(),
        lastMessage: mockMessages[4],
      },
      {
        characterId: 1,
        characterName: '蒼井セイラ（Seira）',
        thumbnailUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
        creatorName: '星野アトリエ',
        lastChatAt: new Date(now - 6 * day).toISOString(),
        lastMessage: mockMessages[6],
      },
      // Older items
      {
        characterId: 5,
        characterName: '蒼井セイラ（Seira） - Shy',
        thumbnailUrl: '/characters/1-5.蒼井-セイラ-embarrassed.png',
        creatorName: 'ゆめ工房',
        lastChatAt: new Date(now - 10 * day).toISOString(),
        lastMessage: mockMessages[7],
      },
      {
        characterId: 3,
        characterName: '蒼井セイラ（Seira） - Fierce',
        thumbnailUrl: '/characters/1-3.蒼井-セイラ-angry.png',
        creatorName: '月影スタジオ',
        lastChatAt: new Date(now - 15 * day).toISOString(),
        lastMessage: mockMessages[2],
      },
      {
        characterId: 2,
        characterName: '蒼井セイラ（Seira） - Smile',
        thumbnailUrl: '/characters/1-2.蒼井-セイラ-smile.png',
        creatorName: '星野アトリエ',
        lastChatAt: new Date(now - 22 * day).toISOString(),
        lastMessage: mockMessages[9],
      },
    ];

    return historyItems.sort(
      (a, b) => new Date(b.lastChatAt).getTime() - new Date(a.lastChatAt).getTime()
    );
  },
};
