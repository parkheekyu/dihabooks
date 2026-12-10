import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import UpsellManager from "@/components/UpsellManager";
import { sampleBooks } from "@/data/mockData";
import { useOffers, updateOffers, resetOffers, discounted, validatePlatform, type PlatformOffers } from "@/data/offers";
import { toast } from "sonner";

const fieldLabel = "text-[11px] font-medium text-muted-foreground";
const selectClass =
  "mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const numeric = (v: string) => Number(v.replace(/[^0-9]/g, "")) || 0;
const won = (n: number) => `${n.toLocaleString()}원`;

/**
 * 추가 판매(옵션·범프오더·결제 후 오퍼) 관리.
 * 위쪽은 사이트 전체에 걸리는 규칙, 아래쪽은 상품별 설정과 성과다.
 */
const AdminUpsell = () => {
  const offers = useOffers();
  const [draft, setDraft] = useState<PlatformOffers>(offers.platform);
  const dirty = JSON.stringify(draft) !== JSON.stringify(offers.platform);

  const fb = draft.fallbackBump;
  const setFb = (patch: Partial<PlatformOffers["fallbackBump"]>) =>
    setDraft({ ...draft, fallbackBump: { ...fb, ...patch } });
  const fbBook = sampleBooks.find((b) => b.id === fb.bookId);

  const save = () => {
    const problem = validatePlatform(draft);
    if (problem) return toast.error(problem);
    updateOffers((prev) => ({ ...prev, platform: draft }));
    toast.success("전체 규칙을 저장했습니다.");
  };

  const reset = () => {
    // 초기화하면 저장소가 견본 값으로 돌아가므로 입력 중이던 값도 맞춘다.
    setDraft(resetOffers().platform);
    toast.success("추가 판매 설정을 견본 값으로 되돌렸습니다.");
  };

  return (
    <div className="max-w-5xl space-y-6">
      <section className="rounded-xl border border-border bg-background p-4 tablet:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold">전체 규칙</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              옵션은 상품마다 작가가 정합니다. 여기서는 범프오더와 결제 후 오퍼를 사이트 전체에 어떻게 적용할지 정합니다.
            </p>
          </div>
          <Button variant="ghost" size="sm" className="shrink-0 gap-1.5 text-xs text-muted-foreground" onClick={reset}>
            <RotateCcw className="h-3.5 w-3.5" /> 견본 값으로 초기화
          </Button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 desktop:grid-cols-2">
          {/* 범프오더 */}
          <div className="space-y-3 rounded-lg border border-border p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">범프오더</p>
                <p className="mt-0.5 text-xs text-muted-foreground">끄면 모든 주문서에서 범프오더가 사라집니다.</p>
              </div>
              <Switch
                checked={draft.bumpEnabled}
                onCheckedChange={(bumpEnabled) => setDraft({ ...draft, bumpEnabled })}
                aria-label="범프오더 사용"
              />
            </div>

            <div className={`space-y-3 border-t border-border pt-3 ${draft.bumpEnabled ? "" : "pointer-events-none opacity-50"}`}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">기본 범프오더</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    작가가 범프오더를 정해 두지 않은 상품의 주문서에 나옵니다.
                  </p>
                </div>
                <Switch checked={fb.enabled} onCheckedChange={(enabled) => setFb({ enabled })} aria-label="기본 범프오더 사용" />
              </div>
              {fb.enabled && (
                <div className="grid grid-cols-1 gap-3 tablet:grid-cols-[1fr_110px]">
                  <div>
                    <label className={fieldLabel} htmlFor="fb-book">전자책</label>
                    <select id="fb-book" value={fb.bookId} onChange={(e) => setFb({ bookId: e.target.value })} className={selectClass}>
                      {sampleBooks.map((b) => {
                        const out = offers.promoOptOut.includes(b.id);
                        return (
                          <option key={b.id} value={b.id} disabled={out}>
                            {b.title} · {b.author}{out ? " (할인 오퍼 미참여)" : ""}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                  <div>
                    <label className={fieldLabel} htmlFor="fb-rate">할인율 (%)</label>
                    <Input
                      id="fb-rate" inputMode="numeric" value={fb.discount || ""}
                      onChange={(e) => setFb({ discount: numeric(e.target.value) })} className="mt-1 text-sm"
                    />
                  </div>
                  {fbBook && (
                    <p className="text-[11px] text-primary tablet:col-span-2">
                      판매가 {won(fbBook.price)} → 주문서에서 +{won(discounted(fbBook.price, fb.discount))}
                    </p>
                  )}
                  <div className="tablet:col-span-2">
                    <label className={fieldLabel} htmlFor="fb-headline">강조 문구</label>
                    <Input
                      id="fb-headline" value={fb.headline} maxLength={20}
                      onChange={(e) => setFb({ headline: e.target.value })} className="mt-1 text-sm"
                    />
                  </div>
                  <div className="tablet:col-span-2">
                    <label className={fieldLabel} htmlFor="fb-desc">설명</label>
                    <Input
                      id="fb-desc" value={fb.description} maxLength={80}
                      onChange={(e) => setFb({ description: e.target.value })} className="mt-1 text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 결제 후 오퍼 */}
          <div className="space-y-3 rounded-lg border border-border p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">결제 후 오퍼</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  결제 완료 화면의 &lsquo;함께 읽으면 좋은 전자책&rsquo;입니다.
                </p>
              </div>
              <Switch
                checked={draft.afterEnabled}
                onCheckedChange={(afterEnabled) => setDraft({ ...draft, afterEnabled })}
                aria-label="결제 후 오퍼 사용"
              />
            </div>

            <div className={`space-y-3 border-t border-border pt-3 ${draft.afterEnabled ? "" : "pointer-events-none opacity-50"}`}>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={fieldLabel} htmlFor="after-rate">할인율 (%)</label>
                  <Input
                    id="after-rate" inputMode="numeric" value={draft.afterDiscount || ""}
                    onChange={(e) => setDraft({ ...draft, afterDiscount: numeric(e.target.value) })} className="mt-1 text-sm"
                  />
                </div>
                <div>
                  <label className={fieldLabel} htmlFor="after-count">노출 권수</label>
                  <Input
                    id="after-count" inputMode="numeric" value={draft.afterCount || ""}
                    onChange={(e) => setDraft({ ...draft, afterCount: numeric(e.target.value) })} className="mt-1 text-sm"
                  />
                </div>
                <div>
                  <label className={fieldLabel} htmlFor="after-min">유효 시간 (분)</label>
                  <Input
                    id="after-min" inputMode="numeric" value={draft.afterMinutes || ""}
                    onChange={(e) => setDraft({ ...draft, afterMinutes: numeric(e.target.value) })} className="mt-1 text-sm"
                  />
                </div>
              </div>
              <ul className="space-y-1 text-xs leading-relaxed text-muted-foreground">
                <li>· 추천 순서: 작가가 고른 책 → 같은 작가 → 같은 카테고리 → 판매량</li>
                <li>· 방금 산 책, 이미 가진 책, 할인 오퍼에 참여하지 않는 책은 빠집니다.</li>
                <li>· 할인가는 결제를 마친 사람에게만, 유효 시간 동안만 적용됩니다.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2">
          {dirty && <span className="text-xs text-muted-foreground">저장하지 않은 변경이 있습니다.</span>}
          <Button variant="outline" size="sm" disabled={!dirty} onClick={() => setDraft(offers.platform)}>되돌리기</Button>
          <Button size="sm" disabled={!dirty} onClick={save}>저장</Button>
        </div>
      </section>

      <UpsellManager books={sampleBooks} scope="admin" />
    </div>
  );
};

export default AdminUpsell;
