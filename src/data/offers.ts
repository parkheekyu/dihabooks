import { useSyncExternalStore } from "react";
import type { Book } from "@/components/BookCard";
import { sampleBooks } from "@/data/mockData";

/**
 * 추가 판매 설정: 옵션, 범프오더, 결제 후 오퍼.
 *
 * 누가 무엇을 정하는가
 * - 작가: 자기 상품의 옵션, 범프오더(자기 다른 전자책만), 함께 읽으면 좋은 전자책, 할인 오퍼 참여 여부.
 * - 관리자: 기능 전체 켜고 끄기, 기본 범프오더, 결제 후 오퍼의 할인율·개수·유효 시간. 모든 상품을 대신 고칠 수 있다.
 *
 * 서버가 없는 데모라 브라우저 localStorage에 저장한다. 아래 초깃값은 전부 견본이다.
 */

export type BookOption = {
  id: string;
  label: string;
  description: string;
  price: number;
  originalPrice?: number;
};

/**
 * 상품 하나의 옵션 구성.
 * 기본 구성의 가격은 따로 두지 않고 상품 판매가를 그대로 쓴다. 그래야 스토어 카드 가격과 어긋나지 않는다.
 * extras가 비어 있으면 옵션이 없는 상품이다.
 */
export type OptionSet = {
  baseLabel: string;
  baseDescription: string;
  extras: BookOption[];
};

export type BumpConfig = {
  enabled: boolean;
  /** 같이 권할 전자책. 같은 작가의 다른 전자책만 고를 수 있다. */
  bookId: string;
  /** 같이 살 때만 적용되는 가격. */
  price: number;
  headline: string;
  description: string;
};

export type PlatformOffers = {
  bumpEnabled: boolean;
  /** 작가가 범프오더를 정해 두지 않은 상품의 주문서에 쓰는 기본 범프오더. */
  fallbackBump: { enabled: boolean; bookId: string; discount: number; headline: string; description: string };
  afterEnabled: boolean;
  /** 결제 후 오퍼 할인율(%). */
  afterDiscount: number;
  /** 결제 완료 화면에 보여 줄 권수. */
  afterCount: number;
  /** 결제 후 할인가가 유지되는 시간(분). */
  afterMinutes: number;
};

export type OfferState = {
  options: Record<string, OptionSet>;
  bumps: Record<string, BumpConfig>;
  /** 상품별 '함께 읽으면 좋은 전자책'. 결제 후 오퍼에서 가장 먼저 추천된다. */
  related: Record<string, string[]>;
  /** 플랫폼 할인 오퍼(기본 범프오더·결제 후 오퍼)에서 빠지겠다고 한 상품. */
  promoOptOut: string[];
  platform: PlatformOffers;
};

export const OPTION_LIMIT = 4;
export const emptyOptionSet = (): OptionSet => ({ baseLabel: "전자책", baseDescription: "웹 뷰어로 바로 읽기", extras: [] });
export const emptyBump = (): BumpConfig => ({
  enabled: false, bookId: "", price: 0, headline: "이 주문에만 드리는 추가 혜택", description: "",
});

const defaults: OfferState = {
  options: {
    "1": {
      baseLabel: "전자책",
      baseDescription: "웹 뷰어로 바로 읽기",
      extras: [
        { id: "plus", label: "전자책 + 실전 템플릿", description: "채널 기획·대본 템플릿 포함", price: 49000, originalPrice: 69000 },
        { id: "vip", label: "전자책 + 템플릿 + 1:1 피드백", description: "작가의 채널 피드백 1회", price: 99000, originalPrice: 139000 },
      ],
    },
  },
  bumps: {
    "1": {
      enabled: true,
      bookId: "6",
      price: 19000,
      headline: "이 주문에만 드리는 추가 혜택",
      description: "쇼츠를 사업으로 키우는 다음 단계까지 한 번에. 지금 함께 담으면 이 가격입니다.",
    },
  },
  related: { "1": ["6"] },
  promoOptOut: [],
  platform: {
    bumpEnabled: true,
    fallbackBump: {
      enabled: true,
      bookId: "3",
      discount: 30,
      headline: "이 주문에만 드리는 추가 혜택",
      description: "지금 함께 담으면 이 가격에 드립니다.",
    },
    afterEnabled: true,
    afterDiscount: 20,
    afterCount: 3,
    afterMinutes: 15,
  },
};

/* ── 저장소 ── */

const KEY = "dihabooks:offers:v2";

const load = (): OfferState => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null") as Partial<OfferState> | null;
    if (!saved) return defaults;
    return {
      ...defaults,
      ...saved,
      platform: {
        ...defaults.platform,
        ...saved.platform,
        fallbackBump: { ...defaults.platform.fallbackBump, ...saved.platform?.fallbackBump },
      },
    };
  } catch {
    return defaults;
  }
};

let state = load();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  // 관리자 화면과 스토어를 다른 탭에 띄워 둬도 저장한 값이 바로 따라오게 한다.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    state = load();
    emit();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
};

export const useOffers = () => useSyncExternalStore(subscribe, () => state);

export const updateOffers = (change: (prev: OfferState) => OfferState) => {
  state = change(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // 저장소를 못 쓰는 환경이면 탭을 닫을 때까지만 유지된다.
  }
  emit();
};

export const resetOffers = (): OfferState => {
  state = defaults;
  try {
    localStorage.removeItem(KEY);
  } catch {
    // 위와 같다.
  }
  emit();
  return state;
};

/* ── 계산 ── */

const bookById = (id: string) => sampleBooks.find((b) => b.id === id);

/** 할인가는 100원 단위로 내린다. */
export const discounted = (price: number, rate: number) => Math.floor((price * (100 - rate)) / 100 / 100) * 100;

export const discountRate = (price: number, original: number) =>
  original > price && price > 0 ? Math.round((1 - price / original) * 100) : 0;

/** 같은 작가의 다른 전자책. 범프오더와 '함께 읽으면 좋은 전자책'의 후보다. */
export const siblingBooks = (book: Book) => sampleBooks.filter((b) => b.author === book.author && b.id !== book.id);

/** 1. 옵션 — 상품 페이지에 보일 선택지. 추가 옵션이 없으면 빈 배열이고 옵션 영역이 나오지 않는다. */
export const getOptions = (s: OfferState, book: Book): BookOption[] => {
  const set = s.options[book.id];
  if (!set || set.extras.length === 0) return [];
  return [
    {
      id: "basic",
      label: set.baseLabel.trim() || "전자책",
      description: set.baseDescription,
      price: book.price,
      originalPrice: book.originalPrice,
    },
    ...set.extras,
  ];
};

/** 2. 범프오더 — 주문서에서 체크 한 번으로 같이 담는 추가 상품. */
export type BumpOffer = {
  book: Book;
  price: number;
  headline: string;
  description: string;
  /** 작가가 정한 것인지, 플랫폼 기본 범프오더인지. */
  by: "author" | "platform";
};

/**
 * 주문서에 보여 줄 범프오더를 고른다.
 * 작가가 정해 둔 것이 먼저고, 없거나 쓸 수 없으면 플랫폼 기본 범프오더로 넘어간다.
 * 지금 사는 책과 이미 가진 책은 권하지 않는다.
 */
export const getBumpOffer = (s: OfferState, bookId: string, ownedIds: string[] = []): BumpOffer | null => {
  if (!s.platform.bumpEnabled) return null;
  const usable = (b?: Book): b is Book => !!b && b.id !== bookId && !ownedIds.includes(b.id);

  const own = s.bumps[bookId];
  if (own?.enabled) {
    const target = bookById(own.bookId);
    if (usable(target) && own.price > 0 && own.price < target.price) {
      return { book: target, price: own.price, headline: own.headline, description: own.description, by: "author" };
    }
  }

  const fb = s.platform.fallbackBump;
  if (fb.enabled) {
    const target = bookById(fb.bookId);
    // 할인을 떠안는 쪽은 그 책의 작가라, 참여하지 않겠다고 한 책은 쓰지 않는다.
    if (usable(target) && !s.promoOptOut.includes(target.id)) {
      return {
        book: target,
        price: discounted(target.price, fb.discount),
        headline: fb.headline,
        description: fb.description,
        by: "platform",
      };
    }
  }
  return null;
};

/** 3. 결제 후 오퍼 — 결제 완료 화면의 '함께 읽으면 좋은 전자책'. */
export type AfterOffer = { book: Book; price: number };

/**
 * 추천 순서: ① 산 책의 작가가 직접 고른 책 ② 같은 작가의 다른 책 ③ 같은 카테고리 ④ 나머지.
 * 같은 순위 안에서는 많이 팔린 책이 먼저다.
 * 방금 산 책, 이미 가진 책, 할인 오퍼에 참여하지 않는 책은 빠진다.
 */
export const getAfterPurchaseOffers = (s: OfferState, purchasedIds: string[], ownedIds: string[] = []): AfterOffer[] => {
  const p = s.platform;
  if (!p.afterEnabled) return [];
  const purchased = purchasedIds.map(bookById).filter((b): b is Book => !!b);
  const excluded = new Set([...purchasedIds, ...ownedIds, ...s.promoOptOut]);
  const picks = purchased.flatMap((b) => s.related[b.id] ?? []);
  const authors = new Set(purchased.map((b) => b.author));
  const categories = new Set(purchased.map((b) => b.category));
  const rank = (b: Book) => (picks.includes(b.id) ? 0 : authors.has(b.author) ? 1 : categories.has(b.category) ? 2 : 3);

  return sampleBooks
    .filter((b) => !excluded.has(b.id))
    .sort(
      (a, b) =>
        rank(a) - rank(b) ||
        picks.indexOf(a.id) - picks.indexOf(b.id) ||
        (b.salesCount ?? 0) - (a.salesCount ?? 0),
    )
    .slice(0, p.afterCount)
    .map((book) => ({ book, price: discounted(book.price, p.afterDiscount) }));
};

/* ── 저장 전 검사 ── 문제가 있으면 안내 문구를, 없으면 null을 돌려준다. */

export const validateOptionSet = (set: OptionSet): string | null => {
  if (set.extras.length === 0) return null;
  if (set.extras.length > OPTION_LIMIT) return `추가 옵션은 ${OPTION_LIMIT}개까지 만들 수 있습니다.`;
  const names = [set.baseLabel.trim() || "전자책", ...set.extras.map((o) => o.label.trim())];
  if (names.some((n) => !n)) return "옵션 이름을 입력해주세요.";
  if (new Set(names).size !== names.length) return "옵션 이름이 서로 겹칩니다.";
  for (const o of set.extras) {
    if (o.price < 1000) return `'${o.label.trim()}' 옵션의 판매가는 1,000원 이상이어야 합니다.`;
    if (o.originalPrice && o.originalPrice < o.price) return `'${o.label.trim()}' 옵션의 정가는 판매가보다 낮을 수 없습니다.`;
  }
  return null;
};

export const validateBump = (bump: BumpConfig): string | null => {
  if (!bump.enabled) return null;
  const target = bookById(bump.bookId);
  if (!target) return "범프오더로 함께 권할 전자책을 골라주세요.";
  if (bump.price < 1000) return "범프오더 가격은 1,000원 이상이어야 합니다.";
  if (bump.price >= target.price) return `범프오더 가격은 판매가(${target.price.toLocaleString()}원)보다 낮아야 합니다.`;
  if (!bump.headline.trim()) return "범프오더 강조 문구를 입력해주세요.";
  return null;
};

export const validatePlatform = (p: PlatformOffers): string | null => {
  if (p.fallbackBump.enabled) {
    if (!bookById(p.fallbackBump.bookId)) return "기본 범프오더로 쓸 전자책을 골라주세요.";
    if (p.fallbackBump.discount < 5 || p.fallbackBump.discount > 70) return "기본 범프오더 할인율은 5~70% 사이로 입력해주세요.";
    if (!p.fallbackBump.headline.trim()) return "기본 범프오더 강조 문구를 입력해주세요.";
  }
  if (p.afterEnabled) {
    if (p.afterDiscount < 5 || p.afterDiscount > 70) return "결제 후 오퍼 할인율은 5~70% 사이로 입력해주세요.";
    if (p.afterCount < 1 || p.afterCount > 6) return "결제 후 오퍼는 1~6권까지 보여 줄 수 있습니다.";
    if (p.afterMinutes < 1 || p.afterMinutes > 60) return "유효 시간은 1~60분 사이로 입력해주세요.";
  }
  return null;
};
