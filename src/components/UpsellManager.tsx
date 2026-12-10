import { useState } from "react";
import { Layers, PackagePlus, Gift, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import OptionFields from "@/components/OptionFields";
import type { Book } from "@/components/BookCard";
import {
  useOffers, updateOffers, getOptions, getBumpOffer, siblingBooks, discounted, discountRate,
  emptyOptionSet, emptyBump, validateOptionSet, validateBump,
  type OptionSet, type BumpConfig, type OfferState,
} from "@/data/offers";
import { useOrders, offerStats, SOURCE_LABEL, type LineSource } from "@/lib/orders";
import { sampleBooks } from "@/data/mockData";
import { toast } from "sonner";

interface Props {
  /** 다룰 상품. 작가 화면은 자기 전자책, 관리자 화면은 전체. */
  books: Book[];
  scope: "author" | "admin";
}

const won = (n: number) => `${n.toLocaleString()}원`;

const sourceStyle: Record<LineSource, string> = {
  direct: "bg-secondary text-muted-foreground",
  option: "bg-violet-500/10 text-violet-600",
  bump: "bg-amber-500/10 text-amber-600",
  after: "bg-emerald-500/10 text-emerald-600",
};

/** 상품별 옵션·범프오더·결제 후 오퍼 설정과 성과. 작가 대시보드와 관리자 화면이 같이 쓴다. */
const UpsellManager = ({ books, scope }: Props) => {
  const offers = useOffers();
  const orders = useOrders();
  const [editing, setEditing] = useState<Book | null>(null);

  const stats = offerStats(orders, scope === "author" ? books.map((b) => b.id) : undefined);
  const { platform } = offers;

  const cards = [
    { icon: Layers, label: "옵션 판매", count: stats.option.count, revenue: stats.option.revenue, note: "추가 옵션으로 팔린 건" },
    { icon: PackagePlus, label: "범프오더", count: stats.bump.count, revenue: stats.bump.revenue, note: `주문서에서 함께 담은 비율 ${stats.bump.rate}%` },
    { icon: Gift, label: "결제 후 오퍼", count: stats.after.count, revenue: stats.after.revenue, note: `결제 완료 화면 ${platform.afterDiscount}% 할인` },
  ];

  /** 그 상품의 주문서에 실제로 뜨는 범프오더를 한 줄로. */
  const bumpSummary = (book: Book) => {
    if (!platform.bumpEnabled) return "꺼짐 (관리자 설정)";
    const bump = getBumpOffer(offers, book.id);
    if (!bump) return "없음";
    return `+${won(bump.price)} · ${bump.book.title}`;
  };

  return (
    <div className="space-y-6">
      {/* 성과 */}
      <div>
        <div className="grid grid-cols-1 gap-3 tablet:grid-cols-3">
          {cards.map((c) => (
            <div key={c.label} className="rounded-xl border border-border bg-background p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{c.label}</span>
                <c.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-xl font-bold">{won(c.revenue)}</p>
              <p className="mt-1 text-xs text-muted-foreground">{c.count}건 · {c.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          견본 주문과 이 브라우저에서 결제한 데모 주문을 합친 값입니다. 금액은 쿠폰 적용 전 기준입니다.
        </p>
      </div>

      {/* 상품별 설정 */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">상품별 설정</h3>
        <ul className="divide-y divide-border rounded-xl border border-border bg-background">
          {books.map((book) => {
            const optionCount = getOptions(offers, book).length;
            const joined = !offers.promoOptOut.includes(book.id);
            return (
              <li key={book.id} className="flex flex-col gap-3 p-4 tablet:flex-row tablet:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <img src={book.image} alt="" className="h-12 w-12 shrink-0 rounded-md bg-secondary object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{book.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {scope === "admin" && `${book.author} · `}{won(book.price)}
                    </p>
                  </div>
                </div>
                <dl className="grid shrink-0 grid-cols-1 gap-x-4 gap-y-1 text-xs tablet:w-[300px]">
                  <div className="flex gap-2">
                    <dt className="w-[72px] shrink-0 text-muted-foreground">옵션</dt>
                    <dd className="min-w-0 truncate">{optionCount ? `${optionCount}개` : "없음"}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-[72px] shrink-0 text-muted-foreground">범프오더</dt>
                    <dd className="min-w-0 truncate" title={bumpSummary(book)}>{bumpSummary(book)}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-[72px] shrink-0 text-muted-foreground">결제 후 오퍼</dt>
                    <dd className="min-w-0 truncate">
                      {!platform.afterEnabled
                        ? "꺼짐 (관리자 설정)"
                        : joined
                          ? `참여 · ${won(discounted(book.price, platform.afterDiscount))}에 노출`
                          : "참여 안 함"}
                    </dd>
                  </div>
                </dl>
                <Button
                  variant="outline" size="sm" className="shrink-0 gap-1.5 text-xs"
                  onClick={() => setEditing(book)}
                >
                  <Settings2 className="h-3.5 w-3.5" /> 설정
                </Button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* 최근 내역 */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">최근 추가 판매</h3>
        {stats.recent.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            아직 옵션·범프오더·결제 후 오퍼로 팔린 내역이 없습니다.
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-xl border border-border bg-background">
            {stats.recent.slice(0, 8).map((r, i) => (
              <li key={`${r.orderId}-${i}`} className="flex items-center gap-3 px-4 py-3">
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${sourceStyle[r.line.source]}`}>
                  {SOURCE_LABEL[r.line.source]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{r.line.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {r.date} · {r.orderId}{r.line.note && ` · ${r.line.note}`}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold tabular-nums">{won(r.line.price)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {editing && <OfferEditor key={editing.id} book={editing} offers={offers} scope={scope} onClose={() => setEditing(null)} />}
    </div>
  );
};

/* ── 상품 하나의 설정 ── */

const sectionTitle = "flex items-center gap-2 text-sm font-bold";
const fieldLabel = "text-[11px] font-medium text-muted-foreground";
const selectClass =
  "mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const OfferEditor = ({ book, offers, scope, onClose }: { book: Book; offers: OfferState; scope: Props["scope"]; onClose: () => void }) => {
  const siblings = siblingBooks(book);
  // 범프오더로 붙일 수 있는 책: 작가는 자기 다른 전자책, 관리자는 다른 모든 전자책.
  const bumpBooks = scope === "admin" ? sampleBooks.filter((b) => b.id !== book.id) : siblings;
  const { platform } = offers;

  const [options, setOptions] = useState<OptionSet>(offers.options[book.id] ?? emptyOptionSet());
  const [bump, setBump] = useState<BumpConfig>(offers.bumps[book.id] ?? emptyBump());
  const [related, setRelated] = useState<string[]>(offers.related[book.id] ?? []);
  const [joined, setJoined] = useState(!offers.promoOptOut.includes(book.id));

  const bumpTarget = bumpBooks.find((b) => b.id === bump.bookId);
  const bumpRate = bumpTarget ? discountRate(bump.price, bumpTarget.price) : 0;

  const save = () => {
    const problem = validateOptionSet(options) ?? validateBump(bump);
    if (problem) return toast.error(problem);
    updateOffers((prev) => ({
      ...prev,
      options: { ...prev.options, [book.id]: options },
      bumps: { ...prev.bumps, [book.id]: bump },
      related: { ...prev.related, [book.id]: related },
      promoOptOut: joined ? prev.promoOptOut.filter((id) => id !== book.id) : [...new Set([...prev.promoOptOut, book.id])],
    }));
    toast.success("추가 판매 설정을 저장했습니다. 상품 페이지와 주문서에 바로 반영됩니다.");
    onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[640px]">
        <DialogHeader>
          <DialogTitle className="text-base">추가 판매 설정</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
          <img src={book.image} alt="" className="h-10 w-10 shrink-0 rounded-md object-cover" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{book.title}</p>
            <p className="text-xs text-muted-foreground">{book.author} · {won(book.price)}</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* 1. 옵션 */}
          <section className="space-y-3">
            <h4 className={sectionTitle}><Layers className="h-4 w-4 text-muted-foreground" /> 옵션</h4>
            <OptionFields value={options} onChange={setOptions} basePrice={book.price} />
          </section>

          {/* 2. 범프오더 */}
          <section className="space-y-3 border-t border-border pt-5">
            <div className="flex items-center justify-between gap-3">
              <h4 className={sectionTitle}><PackagePlus className="h-4 w-4 text-muted-foreground" /> 범프오더</h4>
              <Switch
                checked={bump.enabled}
                disabled={bumpBooks.length === 0}
                onCheckedChange={(enabled) =>
                  setBump((prev) => ({ ...prev, enabled, bookId: prev.bookId || bumpBooks[0]?.id || "" }))
                }
                aria-label="범프오더 사용"
              />
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              이 전자책의 주문서에서 체크 한 번으로 함께 담는 추가 상품입니다.{" "}
              {scope === "admin" ? "전자책 하나를 골라 특가로 붙일 수 있습니다." : "내 다른 전자책 가운데 하나를 특가로 붙일 수 있습니다."}{" "}
              설정하지 않으면 주문서에 범프오더가 나오지 않습니다.
            </p>
            {!platform.bumpEnabled && (
              <p className="rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-700">
                지금은 관리자가 범프오더를 꺼 두어 주문서에 나오지 않습니다. 설정은 저장해 둘 수 있습니다.
              </p>
            )}
            {bumpBooks.length === 0 ? (
              <p className="rounded-lg bg-secondary/60 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
                범프오더로 붙일 다른 전자책이 없습니다. 전자책을 2권 이상 판매할 때 쓸 수 있습니다.
              </p>
            ) : bump.enabled && (
              <div className="grid grid-cols-1 gap-3 tablet:grid-cols-2">
                <div>
                  <label className={fieldLabel} htmlFor="bump-book">함께 권할 전자책</label>
                  <select
                    id="bump-book"
                    value={bump.bookId}
                    onChange={(e) => setBump({ ...bump, bookId: e.target.value })}
                    className={selectClass}
                  >
                    {bumpBooks.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.title}{scope === "admin" ? ` · ${b.author}` : ""} ({won(b.price)})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={fieldLabel} htmlFor="bump-price">범프오더 가격 (원)</label>
                  <Input
                    id="bump-price"
                    inputMode="numeric"
                    value={bump.price || ""}
                    onChange={(e) => setBump({ ...bump, price: Number(e.target.value.replace(/[^0-9]/g, "")) || 0 })}
                    placeholder="0"
                    className="mt-1 text-sm"
                  />
                  {bumpTarget && (
                    <p className={`mt-1 text-[11px] ${bumpRate > 0 ? "text-primary" : "text-muted-foreground"}`}>
                      {bumpRate > 0
                        ? `판매가 ${won(bumpTarget.price)}에서 ${bumpRate}% 할인`
                        : `판매가 ${won(bumpTarget.price)}보다 낮게 입력해주세요.`}
                    </p>
                  )}
                </div>
                <div className="tablet:col-span-2">
                  <label className={fieldLabel} htmlFor="bump-headline">강조 문구</label>
                  <Input
                    id="bump-headline"
                    value={bump.headline}
                    onChange={(e) => setBump({ ...bump, headline: e.target.value })}
                    maxLength={20}
                    placeholder="이 주문에만 드리는 추가 혜택"
                    className="mt-1 text-sm"
                  />
                </div>
                <div className="tablet:col-span-2">
                  <label className={fieldLabel} htmlFor="bump-desc">설명</label>
                  <Textarea
                    id="bump-desc"
                    value={bump.description}
                    onChange={(e) => setBump({ ...bump, description: e.target.value })}
                    maxLength={80}
                    placeholder="왜 함께 사면 좋은지 한두 문장으로 적어주세요."
                    className="mt-1 min-h-[64px] resize-none text-sm"
                  />
                  <p className="mt-1 text-right text-[11px] text-muted-foreground">{bump.description.length} / 80</p>
                </div>
              </div>
            )}
          </section>

          {/* 3. 결제 후 오퍼 */}
          <section className="space-y-3 border-t border-border pt-5">
            <h4 className={sectionTitle}><Gift className="h-4 w-4 text-muted-foreground" /> 결제 후 오퍼</h4>
            <p className="text-xs leading-relaxed text-muted-foreground">
              결제 완료 화면의 &lsquo;함께 읽으면 좋은 전자책&rsquo;입니다. 할인율({platform.afterDiscount}%)과
              유효 시간({platform.afterMinutes}분)은 관리자가 정합니다.
            </p>
            {!platform.afterEnabled && (
              <p className="rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-700">
                지금은 관리자가 결제 후 오퍼를 꺼 두었습니다. 설정은 저장해 둘 수 있습니다.
              </p>
            )}
            <div className="flex items-start justify-between gap-3 rounded-lg border border-border p-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold">할인 오퍼에 참여</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  다른 전자책을 산 고객에게 이 전자책이 {won(discounted(book.price, platform.afterDiscount))}에 권해집니다.
                  할인된 금액 기준으로 정산됩니다.
                </p>
              </div>
              <Switch checked={joined} onCheckedChange={setJoined} aria-label="할인 오퍼 참여" />
            </div>
            <div>
              <p className="text-sm font-semibold">함께 읽으면 좋은 전자책</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                이 전자책을 산 고객에게 가장 먼저 추천됩니다. 고르지 않으면 같은 작가 · 같은 카테고리 · 판매량 순으로 자동 추천됩니다.
              </p>
              {siblings.length === 0 ? (
                <p className="mt-2 rounded-lg bg-secondary/60 px-3 py-2.5 text-xs text-muted-foreground">
                  직접 고를 수 있는 내 다른 전자책이 없어 자동 추천으로 채워집니다.
                </p>
              ) : (
                <div className="mt-2 space-y-1.5">
                  {siblings.map((b) => {
                    const checked = related.includes(b.id);
                    return (
                      <label key={b.id} className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border px-3 py-2.5 hover:bg-secondary/40">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => setRelated(checked ? related.filter((id) => id !== b.id) : [...related, b.id])}
                          className="h-4 w-4 accent-[hsl(var(--primary))]"
                        />
                        <span className="min-w-0 flex-1 truncate text-sm">{b.title}</span>
                        <span className="shrink-0 text-xs text-muted-foreground">{won(b.price)}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <Button variant="outline" size="sm" onClick={onClose}>취소</Button>
          <Button size="sm" onClick={save}>저장</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UpsellManager;
