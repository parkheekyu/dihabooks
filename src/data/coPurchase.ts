import type { Book } from "@/components/BookCard";
import { sampleBooks } from "@/data/mockData";

/**
 * 함께 산 책 집계.
 *
 * "이 책을 산 사람들이 다른 어떤 책을 많이 샀는가"를 구매자별 구매 목록에서 센다.
 * 같은 주문에 담긴 것만이 아니라, 같은 사람이 따로 산 것도 함께 산 것으로 본다.
 *
 * 실제 서비스에서는 환불을 뺀 주문 기록으로 하루 한 번 계산해 두면 된다.
 * 데모에는 주문 기록이 없어 아래 구매 이력을 지어내서 쓴다. 실제 판매 데이터가 아니다.
 */

/** 견본 구매 이력: 구매자 한 명이 산 책 id 목록. 씨앗 값이 고정이라 매번 같은 결과가 나온다. */
const buildSampleHistories = (books: Book[]): string[][] => {
  let seed = 20261210;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const histories: string[][] = [];
  for (let n = 0; n < 400; n++) {
    const first = books[Math.floor(rand() * books.length)];
    const owned = new Set([first.id]);
    // 한 권을 산 사람은 같은 작가·같은 카테고리 책을 더 자주 산다고 가정한다.
    for (const other of books) {
      if (other.id === first.id) continue;
      const chance = other.author === first.author ? 0.45 : other.category === first.category ? 0.2 : 0.04;
      if (rand() < chance) owned.add(other.id);
    }
    histories.push([...owned]);
  }
  return histories;
};

const sampleHistories = buildSampleHistories(sampleBooks);

/**
 * 기준 책(들)을 산 사람들이 함께 산 책과 그 사람 수.
 * extraHistories로 견본 밖의 구매 목록(이 브라우저에서 산 책)을 더할 수 있다.
 */
export const coPurchaseCounts = (bookIds: string[], extraHistories: string[][] = []): Map<string, number> => {
  const counts = new Map<string, number>();
  for (const history of [...sampleHistories, ...extraHistories]) {
    if (!bookIds.some((id) => history.includes(id))) continue;
    for (const id of history) {
      if (bookIds.includes(id)) continue;
      counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }
  return counts;
};
