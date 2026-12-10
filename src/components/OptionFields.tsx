import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OPTION_LIMIT, discountRate, type OptionSet, type BookOption } from "@/data/offers";

interface Props {
  value: OptionSet;
  onChange: (next: OptionSet) => void;
  /** 상품 판매가. 기본 구성은 이 가격을 그대로 쓴다. */
  basePrice: number;
}

const numeric = (v: string) => Number(v.replace(/[^0-9]/g, "")) || 0;
const label = "text-[11px] font-medium text-muted-foreground";

/** 상품의 옵션 구성을 입력받는다. 작가 등록 폼, 관리자 등록 폼, 추가 판매 설정이 같이 쓴다. */
const OptionFields = ({ value, onChange, basePrice }: Props) => {
  const setExtra = (id: string, patch: Partial<BookOption>) =>
    onChange({ ...value, extras: value.extras.map((o) => (o.id === id ? { ...o, ...patch } : o)) });

  const addExtra = () =>
    onChange({
      ...value,
      extras: [...value.extras, { id: `opt-${Date.now().toString(36)}`, label: "", description: "", price: 0 }],
    });

  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-muted-foreground">
        같은 전자책을 구성만 달리해 팔 때 씁니다. 옵션을 하나 이상 추가하면 상품 페이지에 옵션 선택이 나타납니다.
      </p>

      {value.extras.length > 0 && (
        <div className="rounded-lg border border-border bg-secondary/30 p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold">기본 구성</span>
            <span className="text-xs text-muted-foreground">
              {basePrice > 0 ? `${basePrice.toLocaleString()}원 · 상품 판매가와 같음` : "상품 판매가를 따릅니다"}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 tablet:grid-cols-2">
            <div>
              <label className={label}>이름</label>
              <Input
                value={value.baseLabel}
                onChange={(e) => onChange({ ...value, baseLabel: e.target.value })}
                placeholder="전자책"
                maxLength={30}
                className="mt-1 bg-background text-sm"
              />
            </div>
            <div>
              <label className={label}>설명</label>
              <Input
                value={value.baseDescription}
                onChange={(e) => onChange({ ...value, baseDescription: e.target.value })}
                placeholder="웹 뷰어로 바로 읽기"
                maxLength={40}
                className="mt-1 bg-background text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {value.extras.map((o, i) => {
        const rate = o.originalPrice ? discountRate(o.price, o.originalPrice) : 0;
        return (
          <div key={o.id} className="rounded-lg border border-border p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold">추가 옵션 {i + 1}</span>
              <button
                type="button"
                onClick={() => onChange({ ...value, extras: value.extras.filter((x) => x.id !== o.id) })}
                aria-label={`추가 옵션 ${i + 1} 삭제`}
                className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2 tablet:grid-cols-2">
              <div>
                <label className={label}>이름</label>
                <Input
                  value={o.label}
                  onChange={(e) => setExtra(o.id, { label: e.target.value })}
                  placeholder="예: 전자책 + 실전 템플릿"
                  maxLength={30}
                  className="mt-1 text-sm"
                />
              </div>
              <div>
                <label className={label}>설명</label>
                <Input
                  value={o.description}
                  onChange={(e) => setExtra(o.id, { description: e.target.value })}
                  placeholder="예: 채널 기획·대본 템플릿 포함"
                  maxLength={40}
                  className="mt-1 text-sm"
                />
              </div>
              <div>
                <label className={label}>판매가 (원)</label>
                <Input
                  inputMode="numeric"
                  value={o.price || ""}
                  onChange={(e) => setExtra(o.id, { price: numeric(e.target.value) })}
                  placeholder="0"
                  className="mt-1 text-sm"
                />
              </div>
              <div>
                <label className={label}>정가 (할인 표시용, 선택)</label>
                <Input
                  inputMode="numeric"
                  value={o.originalPrice || ""}
                  onChange={(e) => setExtra(o.id, { originalPrice: numeric(e.target.value) || undefined })}
                  placeholder="비워두면 할인 표시 없음"
                  className="mt-1 text-sm"
                />
                {rate > 0 && <p className="mt-1 text-[11px] text-primary">{rate}% 할인으로 표시됩니다.</p>}
              </div>
            </div>
          </div>
        );
      })}

      {value.extras.length < OPTION_LIMIT ? (
        <Button type="button" variant="outline" size="sm" className="gap-1.5 text-xs" onClick={addExtra}>
          <Plus className="h-3.5 w-3.5" /> 옵션 추가
        </Button>
      ) : (
        <p className="text-[11px] text-muted-foreground">추가 옵션은 {OPTION_LIMIT}개까지 만들 수 있습니다.</p>
      )}
    </div>
  );
};

export default OptionFields;
