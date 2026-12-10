import type { ComponentType } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, BookOpen, ShoppingBag, Receipt, Plus, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import InstructorBookList from "@/components/InstructorBookList";
import ProductEdit from "@/components/ProductEdit";
import { UpsellStats } from "@/components/OfferSettings";
import { sampleBooks } from "@/data/mockData";

import InstructorOverview from "@/live/InstructorOverview";
import InstructorSales from "@/live/InstructorSales";
import InstructorSettlement from "@/live/InstructorSettlement";
import InstructorBookNew from "@/live/InstructorBookNew";

/**
 * 작가 대시보드. 메뉴 구성과 주소(/instructor/...)는 실제 서비스와 같고,
 * 각 화면은 src/live 아래에 운영 화면(판매자 테스트 계정 기준)을 옮겨 둔 것이다.
 * 실제 서비스처럼 사이트 헤더·푸터 없이 사이드바와 본문만 있다.
 * 전자책 목록과 수정 화면만 데모에서 직접 만든 것으로, 옵션·범프오더 설정이 여기에 들어간다.
 */

/**
 * 옵션·범프오더는 스토어에 올라 있는 상품에 걸어야 상품 페이지·주문서에 반영된다.
 * 데모에서는 로그인한 작가를 '그라운드'로 보고 그 작가의 전자책을 보여 준다.
 */
const DEMO_AUTHOR = "그라운드";
const myStoreBooks = sampleBooks.filter((b) => b.author === DEMO_AUTHOR);
const wrap = "mx-auto w-full max-w-6xl px-4 py-6 tablet:px-8 tablet:py-9 desktop:px-10 desktop:py-10";

const BooksPage = () => <InstructorBookList books={myStoreBooks} />;

/** 판매 내역 아래에 옵션·범프오더·결제 후 추천으로 팔린 몫을 따로 보여 준다. */
const SalesPage = () => (
  <>
    <InstructorSales />
    <div className={`${wrap} !pt-0`}>
      <h2 className="mb-3 text-base font-bold">옵션 · 범프오더 · 결제 후 추천 성과</h2>
      <UpsellStats bookIds={myStoreBooks.map((b) => b.id)} />
    </div>
  </>
);

const nav: { label: string; to: string; icon: LucideIcon; isNew?: boolean }[] = [
  { label: "대시보드", to: "/instructor", icon: LayoutDashboard },
  { label: "전자책 관리", to: "/instructor/books", icon: BookOpen },
  { label: "판매 내역", to: "/instructor/sales", icon: ShoppingBag },
  { label: "정산 내역", to: "/instructor/settlement", icon: Receipt },
];

const pages: Record<string, ComponentType> = {
  "/instructor": InstructorOverview,
  "/instructor/books": BooksPage,
  "/instructor/books/new": InstructorBookNew,
  "/instructor/sales": SalesPage,
  "/instructor/settlement": InstructorSettlement,
};

const InstructorDashboard = () => {
  const path = useLocation().pathname.replace(/\/+$/, "") || "/instructor";
  // 전자책 수정(/instructor/books/:id/edit)은 내 전자책일 때만 연다.
  const editId = path.match(/^\/instructor\/books\/([^/]+)\/edit$/)?.[1];
  const Page = pages[path] ?? InstructorOverview;
  const isActive = (to: string) => path === to || (to === "/instructor/books" && path.startsWith("/instructor/books/"));

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <div className="flex min-h-0 flex-1 flex-col bg-secondary/20 tablet:flex-row">
        <aside className="shrink-0 border-b border-border bg-background tablet:w-60 tablet:border-b-0 tablet:border-r">
          <div className="p-4 tablet:p-5 desktop:p-6">
            <h2 className="text-lg font-bold">
              <Link to="/">작가 대시보드</Link>
            </h2>
            <nav className="mt-4 flex gap-1 overflow-x-auto tablet:mt-6 tablet:flex-col">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive(item.to) ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm transition-colors",
                    isActive(item.to) ? "bg-secondary font-medium" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground",
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {item.label}
                  {item.isNew && (
                    <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold leading-none text-amber-600">NEW</span>
                  )}
                </Link>
              ))}
              <Link
                to="/instructor/books/new"
                className="ml-1 flex shrink-0 items-center justify-center whitespace-nowrap tablet:ml-0 tablet:mt-2 gap-1.5 rounded-lg bg-foreground px-3 py-2.5 text-sm font-semibold text-background hover:bg-foreground/90"
              >
                <Plus className="h-4 w-4" /> 새 전자책 등록
              </Link>
            </nav>
          </div>
        </aside>
        {/* 옮겨 온 화면은 본문 여백(max-w-6xl 래퍼)까지 포함하고 있다. */}
        <main className="live-static min-w-0 flex-1">
          {editId ? (
            <div className={wrap}>
              <ProductEdit bookId={myStoreBooks.some((b) => b.id === editId) ? editId : ""} scope="author" backTo="/instructor/books" />
            </div>
          ) : (
            <Page />
          )}
        </main>
      </div>
    </div>
  );
};

export default InstructorDashboard;
