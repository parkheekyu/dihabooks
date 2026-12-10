import { Link } from "react-router-dom";
import type { Book } from "@/components/BookCard";
import { useOffers, getOptions, getBumpOffer } from "@/data/offers";

/**
 * 작가의 전자책 목록(/instructor/books). 마크업은 운영 화면을 따랐고,
 * 수정 화면으로 이어져야 해서 스토어에 올라 있는 견본 작가의 상품을 보여 준다. 판매 수·매출은 견본이다.
 */
const cols = "desktop:grid-cols-[minmax(280px,1.8fr)_100px_110px_170px_150px_120px]";
const stat = "rounded-xl border border-border-subtle bg-card px-4 py-4";

const InstructorBookList = ({ books }: { books: Book[] }) => {
  const offers = useOffers();
  // 판매 수는 실제 수치가 아니라 상품 번호로 만든 견본 값이다.
  const sold = (b: Book) => ((Number(b.id) || 1) * 7) % 23 + 5;
  const totalSold = books.reduce((n, b) => n + sold(b), 0);
  const totalRevenue = books.reduce((n, b) => n + sold(b) * b.price, 0);

  const summary = [
    ["전체 전자책", String(books.length)],
    ["판매 중", String(books.length)],
    ["검수 대기", "0"],
    ["누적 판매", `${totalSold.toLocaleString()}권`],
    ["누적 매출", `${totalRevenue.toLocaleString()}원`],
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 tablet:px-8 tablet:py-9 desktop:px-10 desktop:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">내 등록 목록</h1>
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/instructor/books/new" className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background hover:bg-foreground/90">
            새 전자책 등록
          </Link>
          <Link to="/apply-author" className="text-sm font-semibold text-primary hover:underline">작가 신청 안내</Link>
        </div>
      </div>
      <p className="mt-2 text-sm text-zinc-500">등록한 전자책을 확인하고 관리하세요.</p>

      <div className="mt-8 grid grid-cols-2 gap-3 desktop:grid-cols-5">
        {summary.map(([label, value]) => (
          <div key={label} className={stat}>
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="mt-2 text-lg font-bold tabular-nums">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold">등록한 전자책</h2>
          <p className="mt-1 text-xs text-muted-foreground">상품 상태와 판매 정보를 한눈에 확인하고 관리하세요.</p>
        </div>
        <span className="text-xs text-muted-foreground">총 {books.length}권</span>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-border-subtle bg-card">
        <div className={`hidden ${cols} items-center gap-4 border-b border-border-subtle bg-secondary/35 px-5 py-3 text-[11px] font-semibold text-muted-foreground desktop:grid`}>
          <span>전자책</span><span>상태</span><span>판매가</span><span>판매·매출</span><span>옵션·범프오더</span><span className="text-right">관리</span>
        </div>
        <ul className="divide-y divide-border-subtle">
          {books.map((b) => {
            const optionCount = getOptions(offers, b).length;
            const bump = getBumpOffer(offers, b.id);
            return (
              <li key={b.id} className={`grid gap-4 px-4 py-4 ${cols} desktop:items-center desktop:gap-4 desktop:px-5`}>
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-20 w-14 shrink-0 overflow-hidden rounded-md bg-secondary ring-1 ring-border-subtle">
                    <img alt="" className="h-full w-full object-cover" src={b.image} />
                  </div>
                  <div className="min-w-0">
                    <Link to={`/instructor/books/${b.id}/edit`} className="block truncate text-sm font-bold hover:text-primary hover:underline">
                      {b.title}
                    </Link>
                    <p className="mt-1 truncate text-xs text-muted-foreground">{b.author}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                      <span className="rounded bg-secondary px-1.5 py-0.5">{b.category}</span>
                      <span className="text-indigo-600">PDF 업로드됨</span>
                      <span className="truncate">/book/{b.slug ?? b.id}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">판매중</span>
                </div>
                <p className="text-sm font-bold tabular-nums desktop:text-left">{b.price.toLocaleString()}원</p>
                <div className="flex items-center gap-5 text-xs">
                  <div><p className="text-muted-foreground">판매</p><p className="mt-1 font-bold tabular-nums">{sold(b).toLocaleString()}권</p></div>
                  <div><p className="text-muted-foreground">매출</p><p className="mt-1 font-bold tabular-nums">{(sold(b) * b.price).toLocaleString()}원</p></div>
                </div>
                <div className="space-y-1 text-xs">
                  <p><span className="text-muted-foreground">옵션</span> <span className="font-semibold">{optionCount ? `${optionCount}개` : "없음"}</span></p>
                  <p><span className="text-muted-foreground">범프오더</span> <span className="font-semibold">{bump ? `+${bump.price.toLocaleString()}원` : "없음"}</span></p>
                </div>
                <div className="flex flex-wrap items-center justify-start gap-3 desktop:justify-end">
                  <Link to={`/instructor/books/${b.id}/edit`} className="rounded-md border border-border px-2.5 py-1 text-xs font-semibold hover:bg-secondary">수정</Link>
                  <Link to={`/reader/${b.id}`} className="text-xs font-semibold text-primary hover:underline">미리보기</Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default InstructorBookList;
