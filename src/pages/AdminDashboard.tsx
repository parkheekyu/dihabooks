import { useRef, useState, type ComponentType } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, ShieldCheck, PenLine, Package, Ticket, House, ShoppingCart, Star,
  MessagesSquare, ChartColumn, MessageCircleQuestion, KeyRound, Settings,
  ChevronDown, ChevronRight, Menu, type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { OfferSettingsForm, type OfferSettingsHandle } from "@/components/OfferSettings";
import { sampleBooks } from "@/data/mockData";
import { toast } from "sonner";

import AdminOverview from "@/live/AdminOverview";
import AdminMembers from "@/live/AdminMembers";
import AdminStaff from "@/live/AdminStaff";
import AdminAuthors from "@/live/AdminAuthors";
import AdminAuthorApplications from "@/live/AdminAuthorApplications";
import AdminEbooks from "@/live/AdminEbooks";
import AdminEbookForm from "@/live/AdminEbookForm";
import AdminCoupons from "@/live/AdminCoupons";
import AdminHome from "@/live/AdminHome";
import AdminOrders from "@/live/AdminOrders";
import AdminRefunds from "@/live/AdminRefunds";
import AdminSettlements from "@/live/AdminSettlements";
import AdminSettlementSales from "@/live/AdminSettlementSales";
import AdminReviews from "@/live/AdminReviews";
import AdminPosts from "@/live/AdminPosts";
import AdminComments from "@/live/AdminComments";
import AdminStatsSales from "@/live/AdminStatsSales";
import AdminStatsTraffic from "@/live/AdminStatsTraffic";
import AdminStatsPages from "@/live/AdminStatsPages";
import AdminInquiries from "@/live/AdminInquiries";
import AdminIntegrations from "@/live/AdminIntegrations";
import AdminSettings from "@/live/AdminSettings";
import AdminSettingsSeo from "@/live/AdminSettingsSeo";
import AdminSettingsHeaderFooter from "@/live/AdminSettingsHeaderFooter";

/**
 * 관리자 화면. 메뉴 구성과 주소(/admin/...)는 실제 서비스와 같다.
 * 각 화면은 src/live 아래에 운영 화면을 옮겨 둔 것이고, 회원·주문·매출 데이터만 견본이다.
 * 상품 수정(/admin/ebooks/:id/edit)은 운영 화면의 상품 폼에 옵션·범프오더 구획을 더한 것이다.
 */
type Item = { label: string; to: string; isNew?: boolean };
type Entry = Item & { icon: LucideIcon } | { label: string; icon: LucideIcon; children: Item[] };

const menu: Entry[] = [
  { label: "대시보드", icon: LayoutDashboard, to: "/admin" },
  { label: "멤버 목록", icon: Users, to: "/admin/members" },
  { label: "운영진", icon: ShieldCheck, to: "/admin/staff" },
  {
    label: "작가", icon: PenLine,
    children: [
      { label: "작가 관리", to: "/admin/authors" },
      { label: "작가 신청", to: "/admin/author-applications" },
    ],
  },
  { label: "상품 관리", icon: Package, to: "/admin/ebooks" },
  { label: "쿠폰 관리", icon: Ticket, to: "/admin/coupons" },
  { label: "메인 편집", icon: House, to: "/admin/home" },
  {
    label: "주문", icon: ShoppingCart,
    children: [
      { label: "주문 목록", to: "/admin/orders" },
      { label: "환불/취소", to: "/admin/orders/refunds" },
      { label: "정산 관리", to: "/admin/settlements" },
    ],
  },
  { label: "리뷰", icon: Star, to: "/admin/reviews" },
  {
    label: "커뮤니티", icon: MessagesSquare,
    children: [
      { label: "게시물", to: "/admin/community/posts" },
      { label: "댓글", to: "/admin/community/comments" },
    ],
  },
  {
    label: "통계", icon: ChartColumn,
    children: [
      { label: "매출 분석", to: "/admin/statistics/sales" },
      { label: "유입 분석", to: "/admin/statistics/traffic" },
      { label: "페이지 분석", to: "/admin/statistics/pages" },
    ],
  },
  { label: "1:1 문의", icon: MessageCircleQuestion, to: "/admin/inquiries" },
  { label: "연동/API 키", icon: KeyRound, to: "/admin/integrations" },
  {
    label: "설정", icon: Settings,
    children: [
      { label: "일반", to: "/admin/settings" },
      { label: "SEO", to: "/admin/settings/seo" },
      { label: "헤더/푸터", to: "/admin/settings/header-footer" },
    ],
  },
];

/**
 * 상품 수정. 운영 화면의 상품 폼에 상품 값을 채우고, 가격 아래에 옵션·범프오더를 끼워 넣는다.
 * 폼의 저장 버튼 하나로 저장한다. 데모에서 실제로 저장되는 것은 옵션·범프오더뿐이다.
 */
const EbookEdit = ({ bookId }: { bookId: string }) => {
  const book = sampleBooks.find((b) => b.id === bookId);
  const offerRef = useRef<OfferSettingsHandle>(null);

  if (!book) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm text-muted-foreground">상품을 찾을 수 없습니다.</p>
        <Link to="/admin/ebooks" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">상품 관리로</Link>
      </div>
    );
  }

  return (
    <AdminEbookForm
      key={book.id}
      book={book}
      offerSlot={<OfferSettingsForm ref={offerRef} book={book} scope="admin" />}
      onSave={() => {
        if (offerRef.current?.save()) toast.success("저장했습니다. 옵션과 범프오더가 상품 페이지와 주문서에 반영됩니다.");
      }}
    />
  );
};

const pages: Record<string, ComponentType> = {
  "/admin": AdminOverview,
  "/admin/members": AdminMembers,
  "/admin/staff": AdminStaff,
  "/admin/authors": AdminAuthors,
  "/admin/author-applications": AdminAuthorApplications,
  "/admin/ebooks": AdminEbooks,
  "/admin/ebooks/new": AdminEbookForm,
  "/admin/coupons": AdminCoupons,
  "/admin/home": AdminHome,
  "/admin/orders": AdminOrders,
  "/admin/orders/refunds": AdminRefunds,
  "/admin/settlements": AdminSettlements,
  "/admin/reviews": AdminReviews,
  "/admin/community/posts": AdminPosts,
  "/admin/community/comments": AdminComments,
  "/admin/statistics/sales": AdminStatsSales,
  "/admin/statistics/traffic": AdminStatsTraffic,
  "/admin/statistics/pages": AdminStatsPages,
  "/admin/inquiries": AdminInquiries,
  "/admin/integrations": AdminIntegrations,
  "/admin/settings": AdminSettings,
  "/admin/settings/seo": AdminSettingsSeo,
  "/admin/settings/header-footer": AdminSettingsHeaderFooter,
};

const NewTag = () => (
  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold leading-none text-amber-600">NEW</span>
);

const AdminNav = ({ path, onNavigate }: { path: string; onNavigate?: () => void }) => {
  const [closed, setClosed] = useState<string[]>([]);
  // 상품 등록(/admin/ebooks/new)처럼 하위 주소에 있을 때도 상위 메뉴를 켜 둔다.
  const isActive = (to: string) => path === to || (to === "/admin/ebooks" && path.startsWith("/admin/ebooks/"));

  return (
    <nav aria-label="관리자 메뉴" className="space-y-0.5 p-2">
      {menu.map((entry) => {
        if ("children" in entry) {
          const open = !closed.includes(entry.label);
          return (
            <div key={entry.label}>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setClosed((prev) => (open ? [...prev, entry.label] : prev.filter((l) => l !== entry.label)))}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <entry.icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-left">{entry.label}</span>
                {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
              </button>
              {open && (
                <div className="ml-6 mt-0.5 space-y-0.5">
                  {entry.children.map((child) => (
                    <Link
                      key={child.to}
                      to={child.to}
                      onClick={onNavigate}
                      aria-current={isActive(child.to) ? "page" : undefined}
                      className={cn(
                        "block w-full rounded-md px-3 py-1.5 text-left text-xs transition-colors",
                        isActive(child.to) ? "bg-primary/5 font-medium text-primary" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {child.label}
                      {child.isNew && <span className="ml-1.5 align-middle"><NewTag /></span>}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        }
        const active = isActive(entry.to);
        return (
          <div key={entry.to}>
            <Link
              to={entry.to}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                active ? "bg-primary font-medium text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <entry.icon className="h-4 w-4 shrink-0" />
              <span className="flex-1 text-left">{entry.label}</span>
              {entry.isNew && !active && <NewTag />}
            </Link>
          </div>
        );
      })}
    </nav>
  );
};

const AdminDashboard = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const path = location.pathname.replace(/\/+$/, "") || "/admin";
  // 정산 관리의 '매출 집계'는 실제 서비스처럼 ?view=sales로 구분한다.
  const salesView = path === "/admin/settlements" && new URLSearchParams(location.search).get("view") === "sales";
  const editId = path.match(/^\/admin\/ebooks\/([^/]+)\/edit$/)?.[1];
  const Page = salesView ? AdminSettlementSales : pages[path] ?? AdminOverview;
  const title = menu.flatMap((e) => ("children" in e ? e.children : [e])).find((i) => i.to === path)?.label ?? "관리자";

  const brand = (
    <div className="border-b border-border p-4">
      <p className="text-xs text-muted-foreground">관리자</p>
      <p className="mt-0.5 text-sm font-bold">디하북스 어드민</p>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <aside className="hidden w-56 shrink-0 overflow-y-auto border-r border-border bg-background desktop:block">
          {brand}
          <AdminNav path={path} />
        </aside>

        <div className="min-w-0 flex-1 bg-secondary/20">
          <div className="flex items-center gap-3 border-b border-border bg-background px-4 py-3 desktop:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="관리자 메뉴 열기">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 overflow-y-auto p-0">
                {brand}
                <AdminNav path={path} onNavigate={() => setMobileOpen(false)} />
              </SheetContent>
            </Sheet>
            <p className="text-sm font-bold">{title}</p>
          </div>

          <main className="live-static p-4 desktop:p-6">
            {editId ? <EbookEdit bookId={editId} /> : <Page />}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
