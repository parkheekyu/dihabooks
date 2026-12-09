import type { Book } from "@/components/BookCard";
import { sampleBooks } from "@/data/mockData";

/**
 * 판매 확장 기능 세 가지의 데모 값: 옵션, 범프오더, 결제 후 오퍼.
 * 지금은 여기 적어 둔 값으로만 움직이고, 나중에 관리자 화면에서 입력받을 자리다.
 * 이름·가격·문구는 전부 견본이다.
 */

/** 1. 옵션 — 한 상품을 구성만 달리해 파는 선택지. 없는 상품은 옵션 영역이 보이지 않는다. */
export type BookOption = {
  id: string;
  label: string;
  description: string;
  price: number;
  originalPrice?: number;
};

const optionsByBook: Record<string, BookOption[]> = {
  "1": [
    { id: "basic", label: "전자책", description: "웹 뷰어로 바로 읽기", price: 29000, originalPrice: 39000 },
    { id: "plus", label: "전자책 + 실전 템플릿", description: "채널 기획·대본 템플릿 포함", price: 49000, originalPrice: 69000 },
    { id: "vip", label: "전자책 + 템플릿 + 1:1 피드백", description: "작가의 채널 피드백 1회", price: 99000, originalPrice: 139000 },
  ],
};

export const getOptions = (bookId: string): BookOption[] => optionsByBook[bookId] ?? [];

/** 2. 범프오더 — 주문서에서 체크 한 번으로 같이 담는 추가 상품. */
export type BumpOffer = {
  book: Book;
  /** 같이 살 때만 적용되는 가격. */
  price: number;
  headline: string;
  description: string;
};

const bumpByBook: Record<string, { bookId: string; price: number; headline: string; description: string }> = {
  "1": {
    bookId: "10",
    price: 19000,
    headline: "이 주문에만 드리는 추가 혜택",
    description: "쇼츠 제작을 자동으로 돌리는 방법까지 한 번에. 지금 함께 담으면 이 가격입니다.",
  },
};

/** 따로 정해 두지 않은 상품에 쓰는 기본 범프오더. */
const defaultBump = {
  bookId: "3",
  price: 15000,
  headline: "이 주문에만 드리는 추가 혜택",
  description: "지금 함께 담으면 이 가격에 드립니다.",
};

export const getBumpOffer = (bookId: string): BumpOffer | null => {
  const config = bumpByBook[bookId] ?? defaultBump;
  const book = sampleBooks.find((b) => b.id === config.bookId);
  // 지금 사려는 책을 범프오더로 다시 권하지 않는다.
  if (!book || book.id === bookId) return null;
  return { book, price: config.price, headline: config.headline, description: config.description };
};

/** 3. 결제 후 오퍼 — 결제 완료 화면의 '함께 읽으면 좋은 전자책'. */
export const AFTER_PURCHASE_DISCOUNT = 20;

export const afterPurchasePrice = (book: Book) =>
  Math.floor((book.price * (100 - AFTER_PURCHASE_DISCOUNT)) / 100 / 100) * 100;

export const getAfterPurchaseOffers = (purchasedIds: string[], count = 3): Book[] =>
  sampleBooks.filter((b) => !purchasedIds.includes(b.id)).slice(0, count);
