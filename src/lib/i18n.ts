'use client';

import { useState, useCallback } from 'react';

export type Locale = 'ja' | 'en';

const translations = {
  ja: {
    landing: {
      title: 'キャラクターチャット',
      subtitle: 'あなただけのAIキャラクターと会話しよう',
      creator: 'Creator',
      creatorDesc: 'キャラクターを作る',
      user: 'User',
      userDesc: 'チャットを始める',
      hero: {
        title: 'お気に入りのキャラクターに会おう',
        subtitle: '才能あるクリエイターが生み出し、AIが命を吹き込む。あなたの想像を、彼らの創造力で。',
        browseCta: 'キャラクターを探す',
        creatorCta: 'クリエイターになる',
      },
      social: {
        characters: 'キャラクター',
        users: 'ユーザー',
        creators: 'クリエイター',
        chats: 'チャット',
      },
      featured: {
        title: '注目のキャラクター',
        viewAll: 'すべてのキャラクターを見る',
      },
      creatorTeaser: {
        title: 'クリエイターですか？',
        subtitle: 'キャラクターをアップロードして、価格を設定し、すべてのインタラクションから収益を得ましょう',
        cta: 'クリエイターを始める',
      },
      footer: {
        copyright: '© 2026 Sekai Chat. All rights reserved.',
      },
    },
    creator: {
      dashboard: 'マイキャラクター',
      newCharacter: '新規作成',
      edit: '編集',
      delete: '削除',
      previewBtn: 'プレビュー',
      upload: {
        title: '新規キャラクター作成',
        name: 'キャラクター名',
        profile: 'プロフィール',
        profileHint: '最大500文字',
        personality: '性格設定',
        voice: 'ボイス設定',
        voiceMale: '男性',
        voiceFemale: '女性',
        voiceNeutral: '中性',
        extended: '拡張設定（任意）',
        image: '画像アップロード',
        imageHint: 'PNG, JPG, GIF (5MB以下)',
        submit: '作成する',
        save: '保存する',
      },
      previewPage: {
        title: 'プレビュー',
        publish: 'パブリッシュ',
        backToEdit: '編集に戻る',
      },
    },
    user: {
      select: 'キャラクターを選ぶ',
      startChat: 'チャット開始',
      chat: {
        placeholder: 'メッセージを入力...',
        send: '送信',
        voice: '音声再生',
      },
    },
    ageGate: {
      title: '年齢確認',
      warning: 'このサイトは18歳以上向けのコンテンツを含みます。',
      confirm: 'はい、18歳以上です',
      deny: 'いいえ',
    },
    login: {
      title: 'おかえりなさい',
      signupTitle: 'アカウント作成',
      tabLogin: 'ログイン',
      tabSignup: '新規登録',
      email: 'メールアドレス',
      password: 'パスワード',
      passwordConfirm: 'パスワード確認',
      username: 'ユーザー名',
      forgotPassword: 'パスワードをお忘れですか？',
      submit: 'ログイン',
      submitSignup: 'アカウント作成',
      ageConfirm: '18歳以上であることを確認します',
      orContinueWith: 'または',
      noAccount: 'アカウントをお持ちでないですか？',
      hasAccount: 'すでにアカウントをお持ちですか？',
      switchToSignup: '新規登録',
      switchToLogin: 'ログイン',
    },
    nav: {
      home: 'ホーム',
      browse: 'キャラクター',
      shop: 'ショップ',
      creators: 'クリエイター',
      login: 'ログイン',
      mypage: 'マイページ',
      create: '作る',
      profile: 'マイページ',
    },
    browse: {
      title: 'キャラクターを探す',
      sortBy: '並び替え',
      sortPopular: '人気順',
      sortLikes: 'いいね順',
      sortNewest: '新着順',
      filterAll: 'すべて',
      filterFree: '無料のみ',
      filterPaid: '有料のみ',
      filterTags: 'タグで絞り込み',
      noResults: '条件に合うキャラクターが見つかりません',
      clearFilters: 'フィルターをクリア',
      results: '件',
      views: '回再生',
      likes: 'いいね',
      comments: 'コメント',
      free: '無料',
      priceUnit: '円',
      verified: 'IP公認',
      commentPreview: '最新コメント',
    },
    profile: {
      title: 'キャラクタープロフィール',
      personality: '性格',
      backstory: 'プロフィール',
      extendedSettings: '拡張設定',
      tags: 'タグ',
      creator: 'クリエイター',
      verified: 'IP公認クリエイター',
      pricingTitle: '料金プラン',
      freePreview: '無料プレビュー',
      freePreviewDesc: 'お試しでキャラクターと会話できます',
      paidAccess: 'プレミアムアクセス',
      paidAccessDesc: 'すべての会話機能をアンロック',
      startChat: 'チャットを始める',
      unlockAccess: 'アクセスを解除する',
      backToBrowse: 'キャラクター一覧に戻る',
      views: '回再生',
      likes: 'いいね',
      comments: 'コメント',
    },
    payment: {
      title: 'お支払い',
      unlockTitle: 'キャラクターをアンロック',
      unlockDesc: 'このキャラクターとのプレミアム会話をお楽しみください',
      price: '料金',
      payButton: '購入してチャットを始める',
      processing: 'お支払い処理中...',
      success: 'お支払い完了！チャットに移動します...',
      backToProfile: 'プロフィールに戻る',
      securePayment: '安全なお支払い',
      includes: '含まれる機能',
      feature1: '無制限のメッセージ',
      feature2: '音声再生機能',
      feature3: 'すべての表情バリエーション',
    },
    common: {
      loading: '読み込み中...',
      noCharacters: 'キャラクターがいません',
    },
  },
  en: {
    landing: {
      title: 'Character Chat',
      subtitle: 'Talk with your own AI characters',
      creator: 'Creator',
      creatorDesc: 'Create characters',
      user: 'User',
      userDesc: 'Start chatting',
      hero: {
        title: 'Meet Your Favorite Characters',
        subtitle: 'Created by talented artists. Powered by AI. Your fantasy, their imagination.',
        browseCta: 'Start Browsing',
        creatorCta: 'Become a Creator',
      },
      social: {
        characters: 'Characters',
        users: 'Users',
        creators: 'Creators',
        chats: 'Chats',
      },
      featured: {
        title: 'Featured Characters',
        viewAll: 'View All Characters',
      },
      creatorTeaser: {
        title: 'Are You a Creator?',
        subtitle: 'Upload your characters, set your price, and earn from every interaction',
        cta: 'Start Creating',
      },
      footer: {
        copyright: '© 2026 Sekai Chat. All rights reserved.',
      },
    },
    creator: {
      dashboard: 'My Characters',
      newCharacter: 'New Character',
      edit: 'Edit',
      delete: 'Delete',
      previewBtn: 'Preview',
      upload: {
        title: 'Create New Character',
        name: 'Character Name',
        profile: 'Profile',
        profileHint: 'Max 500 characters',
        personality: 'Personality',
        voice: 'Voice Setting',
        voiceMale: 'Male',
        voiceFemale: 'Female',
        voiceNeutral: 'Neutral',
        extended: 'Extended Settings (optional)',
        image: 'Image Upload',
        imageHint: 'PNG, JPG, GIF (Max 5MB)',
        submit: 'Create',
        save: 'Save',
      },
      previewPage: {
        title: 'Preview',
        publish: 'Publish',
        backToEdit: 'Back to Edit',
      },
    },
    user: {
      select: 'Choose a Character',
      startChat: 'Start Chat',
      chat: {
        placeholder: 'Type a message...',
        send: 'Send',
        voice: 'Play Voice',
      },
    },
    ageGate: {
      title: 'Age Verification',
      warning: 'This site contains content intended for adults aged 18 and over.',
      confirm: 'Yes, I am 18 or older',
      deny: 'No',
    },
    login: {
      title: 'Welcome Back',
      signupTitle: 'Create Account',
      tabLogin: 'Login',
      tabSignup: 'Sign Up',
      email: 'Email',
      password: 'Password',
      passwordConfirm: 'Confirm Password',
      username: 'Username',
      forgotPassword: 'Forgot Password?',
      submit: 'Login',
      submitSignup: 'Create Account',
      ageConfirm: 'I am 18 years or older',
      orContinueWith: 'or continue with',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      switchToSignup: 'Sign Up',
      switchToLogin: 'Login',
    },
    nav: {
      home: 'Home',
      browse: 'Browse',
      shop: 'Shop',
      creators: 'Creators',
      login: 'Login',
      mypage: 'My Page',
      create: 'Create',
      profile: 'My Page',
    },
    browse: {
      title: 'Browse Characters',
      sortBy: 'Sort by',
      sortPopular: 'Most Popular',
      sortLikes: 'Most Liked',
      sortNewest: 'Newest',
      filterAll: 'All',
      filterFree: 'Free Only',
      filterPaid: 'Paid Only',
      filterTags: 'Filter by Tags',
      noResults: 'No characters match your filters',
      clearFilters: 'Clear Filters',
      results: 'results',
      views: 'views',
      likes: 'likes',
      comments: 'comments',
      free: 'Free',
      priceUnit: 'JPY',
      verified: 'IP Certified',
      commentPreview: 'Latest Comment',
    },
    profile: {
      title: 'Character Profile',
      personality: 'Personality',
      backstory: 'Profile',
      extendedSettings: 'Extended Settings',
      tags: 'Tags',
      creator: 'Creator',
      verified: 'IP Certified Creator',
      pricingTitle: 'Pricing',
      freePreview: 'Free Preview',
      freePreviewDesc: 'Try chatting with this character for free',
      paidAccess: 'Premium Access',
      paidAccessDesc: 'Unlock all conversation features',
      startChat: 'Start Chatting',
      unlockAccess: 'Unlock Access',
      backToBrowse: 'Back to Browse',
      views: 'views',
      likes: 'likes',
      comments: 'comments',
    },
    payment: {
      title: 'Payment',
      unlockTitle: 'Unlock Character',
      unlockDesc: 'Enjoy premium conversations with this character',
      price: 'Price',
      payButton: 'Purchase and Start Chatting',
      processing: 'Processing payment...',
      success: 'Payment complete! Redirecting to chat...',
      backToProfile: 'Back to Profile',
      securePayment: 'Secure Payment',
      includes: "What's included",
      feature1: 'Unlimited messages',
      feature2: 'Voice playback',
      feature3: 'All expression variants',
    },
    common: {
      loading: 'Loading...',
      noCharacters: 'No characters yet',
    },
  },
};

type TranslationValue = string | Record<string, unknown>;

export function useI18n() {
  const [locale, setLocale] = useState<Locale>('ja');

  const toggleLocale = useCallback(() => {
    setLocale(prev => prev === 'ja' ? 'en' : 'ja');
  }, []);

  const t = useCallback((key: string): string => {
    const keys = key.split('.');
    let value: unknown = translations[locale];

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = (value as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }

    return typeof value === 'string' ? value : key;
  }, [locale]);

  return { locale, setLocale, toggleLocale, t };
}
