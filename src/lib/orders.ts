import { useSyncExternalStore } from "react";
import { sampleBooks } from "@/data/mockData";

/**
 * 데모용 주문 기록. 주문서에서 결제를 마치면 한 줄씩 남기고,
 * 작가·관리자 화면의 추가 판매 성과가 이 기록에서 계산된다.
 * 서버가 없어 브라우저 localStorage에 저장한다.
 */

/** 주문 상품 한 줄이 어떤 경로로 팔렸는지. */
export type LineSource = "direct" | "option" | "bump" | "after";

export const SOURCE_LABEL: Record<LineSource, string> = {
  direct: "일반",
  option: "옵션",
  bump: "범프오더",
  after: "결제 후 추천",
};

export type OrderLine = {
  bookId: string;
  title: string;
  author: string;
  price: number;
  source: LineSource;
  /** 옵션명처럼 덧붙는 설명. */
  note?: string;
};

export type DemoOrder = {
  id: string;
  /** YYYY-MM-DD */
  date: string;
  lines: OrderLine[];
  couponDiscount: number;
  total: number;
};

const line = (bookId: string, source: LineSource, price: number, note?: string): OrderLine => {
  const book = sampleBooks.find((b) => b.id === bookId);
  return { bookId, title: book?.title ?? "", author: book?.author ?? "", price, source, note };
};

const order = (id: string, date: string, lines: OrderLine[]): DemoOrder => ({
  id, date, lines, couponDiscount: 0, total: lines.reduce((sum, l) => sum + l.price, 0),
});

/** 화면이 비어 보이지 않게 넣어 둔 견본 주문. 최신순. */
const seedOrders: DemoOrder[] = [
  order("ORD-20261208-001", "2026-12-08", [line("1", "option", 349000, "전자책 + 캐러셀 템플릿")]),
  order("ORD-20261207-001", "2026-12-07", [line("10", "after", 299000)]),
  order("ORD-20261206-001", "2026-12-06", [line("10", "direct", 299000)]),
  order("ORD-20261205-001", "2026-12-05", [line("1", "option", 499000, "전자책 + 템플릿 + 1:1 피드백")]),
  order("ORD-20261203-002", "2026-12-03", [line("20", "after", 219000)]),
  order("ORD-20261203-001", "2026-12-03", [line("1", "direct", 299000), line("20", "bump", 149000)]),
  order("ORD-20261202-001", "2026-12-02", [line("1", "option", 349000, "전자책 + 캐러셀 템플릿"), line("20", "bump", 149000)]),
  order("ORD-20261201-001", "2026-12-01", [line("1", "direct", 299000)]),
];

const KEY = "dihabooks:orders:v2";

const load = (): DemoOrder[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    return Array.isArray(saved) ? saved : seedOrders;
  } catch {
    return seedOrders;
  }
};

let orders = load();
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};

export const useOrders = () => useSyncExternalStore(subscribe, () => orders);

const pad = (n: number, width = 2) => String(n).padStart(width, "0");

/** 결제를 마친 주문을 기록하고 주문번호를 돌려준다. */
export const recordOrder = (lines: OrderLine[], couponDiscount: number, total: number): string => {
  const now = new Date();
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const sameDay = orders.filter((o) => o.date === date).length;
  const id = `ORD-${date.replace(/-/g, "")}-${pad(sameDay + 1, 3)}`;
  orders = [{ id, date, lines, couponDiscount, total }, ...orders];
  try {
    localStorage.setItem(KEY, JSON.stringify(orders));
  } catch {
    // 저장소를 못 쓰는 환경이면 탭을 닫을 때까지만 유지된다.
  }
  listeners.forEach((l) => l());
  return id;
};

/* ── 추가 판매 성과 ── */

export type OfferStats = {
  option: { count: number; revenue: number };
  bump: { count: number; revenue: number; /** 범프오더가 붙은 주문 비율(%). */ rate: number };
  after: { count: number; revenue: number };
  /** 옵션·범프오더·결제 후 추천으로 생긴 줄만 모은 최근 내역. */
  recent: { orderId: string; date: string; line: OrderLine }[];
};

/**
 * bookIds를 주면 그 상품이 팔린 줄만 센다(작가 화면). 없으면 전체(관리자 화면).
 * 금액은 쿠폰 적용 전 상품 금액 기준이다.
 */
export const offerStats = (all: DemoOrder[], bookIds?: string[]): OfferStats => {
  const mine = (l: OrderLine) => !bookIds || bookIds.includes(l.bookId);
  const stats: OfferStats = {
    option: { count: 0, revenue: 0 },
    bump: { count: 0, revenue: 0, rate: 0 },
    after: { count: 0, revenue: 0 },
    recent: [],
  };
  // 범프오더 비율: 내 상품을 바로 산 주문 가운데 범프오더가 함께 담긴 주문.
  let primaryOrders = 0;
  let bumpedOrders = 0;

  for (const o of all) {
    const primary = o.lines.some((l) => (l.source === "direct" || l.source === "option") && mine(l));
    if (primary) {
      primaryOrders += 1;
      if (o.lines.some((l) => l.source === "bump")) bumpedOrders += 1;
    }
    for (const l of o.lines) {
      if (l.source === "direct" || !mine(l)) continue;
      stats[l.source].count += 1;
      stats[l.source].revenue += l.price;
      stats.recent.push({ orderId: o.id, date: o.date, line: l });
    }
  }
  stats.bump.rate = primaryOrders ? Math.round((bumpedOrders / primaryOrders) * 100) : 0;
  return stats;
};
