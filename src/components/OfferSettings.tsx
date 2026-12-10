import { forwardRef, useImperativeHandle, useState } from "react";
import { Layers, PackagePlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import OptionFields from "@/components/OptionFields";
import type { Book } from "@/components/BookCard";
import {
  useOffers, updateOffers, siblingBooks, discountRate,
  emptyOptionSet, emptyBump, validateOptionSet, validateBump,
  type OptionSet, type BumpConfig,
} from "@/data/offers";
import { sampleBooks } from "@/data/mockData";
import { toast } from "sonner";

type Scope = "author" | "admin";

const won = (n: number) => `${n.toLocaleString()}원`;

// 구획 모양은 들어가는 폼(관리자 상품 폼 / 작가 전자책 폼)의 구획과 맞춘다.
const cardByScope: Record<Scope, string> = {
  admin: "space-y-3 rounded-xl border border-border bg-background p-4 tablet:p-5",
  author: "space-y-3 rounded-xl border border-border-subtle p-4",
};
const sectionTitle = "flex items-center gap-2 text-sm font-semibold";
const fieldLabel = "text-[11px] font-medium text-muted-foreground";
const selectClass =
  "mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export type OfferSettingsHandle = {
  /** 검사 후 저장한다. 문제가 있으면 안내를 띄우고 false를 돌려준다. */
  save: () => boolean;
};

/**
 * 상품 하나의 판매 설정: 옵션, 범프오더.
 * 상품 등록·수정 폼의 가격 아래에 끼워 넣는다. 저장 버튼은 폼의 것을 쓰므로 바깥에서 save()를 부른다.
 */
export const OfferSettingsForm = forwardRef<OfferSettingsHandle, { book: Book; scope: Scope }>(({ book, scope }, ref) => {
  const offers = useOffers();
  const siblings = siblingBooks(book);
  // 범프오더로 붙일 수 있는 책: 작가는 자기 다른 전자책, 관리자는 다른 모든 전자책.
  const bumpBooks = scope === "admin" ? sampleBooks.filter((b) => b.id !== book.id) : siblings;
  const card = cardByScope[scope];

  const [options, setOptions] = useState<OptionSet>(offers.options[book.id] ?? emptyOptionSet());
  const [bump, setBump] = useState<BumpConfig>(offers.bumps[book.id] ?? emptyBump());

  const bumpTarget = bumpBooks.find((b) => b.id === bump.bookId);
  const bumpRate = bumpTarget ? discountRate(bump.price, bumpTarget.price) : 0;

  useImperativeHandle(ref, () => ({
    save: () => {
      const problem = validateOptionSet(options) ?? validateBump(bump);
      if (problem) {
        toast.error(problem);
        return false;
      }
      updateOffers((prev) => ({
        ...prev,
        options: { ...prev.options, [book.id]: options },
        bumps: { ...prev.bumps, [book.id]: bump },
      }));
      return true;
    },
  }));

  return (
    <div className={scope === "admin" ? "space-y-5" : "space-y-4"}>
      {/* 1. 옵션 */}
      <section className={card}>
        <h2 className={sectionTitle}><Layers className="h-4 w-4 text-muted-foreground" /> 옵션</h2>
        <p className="text-xs leading-relaxed text-muted-foreground">
          같은 전자책을 구성만 달리해 팔 때 씁니다. 옵션을 추가하면 상품 페이지에 옵션 선택이 나타납니다.
        </p>
        <OptionFields value={options} onChange={setOptions} basePrice={book.price} />
      </section>

      {/* 2. 범프오더 */}
      <section className={card}>
        <div className="flex items-center justify-between gap-3">
          <h2 className={sectionTitle}><PackagePlus className="h-4 w-4 text-muted-foreground" /> 범프오더</h2>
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
          {scope === "admin" ? "상품 하나를 골라 특가로 붙일 수 있습니다." : "내 다른 상품 가운데 하나를 특가로 붙일 수 있습니다."}{" "}
          설정하지 않으면 주문서에 범프오더가 나오지 않습니다.
        </p>
        {bumpBooks.length === 0 ? (
          <p className="rounded-lg bg-secondary/60 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
            범프오더로 붙일 다른 상품이 없습니다. 상품을 2개 이상 판매할 때 쓸 수 있습니다.
          </p>
        ) : bump.enabled && (
          <div className="grid grid-cols-1 gap-3 tablet:grid-cols-2">
            <div>
              <label className={fieldLabel} htmlFor="bump-book">함께 권할 상품</label>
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
    </div>
  );
});
OfferSettingsForm.displayName = "OfferSettingsForm";
