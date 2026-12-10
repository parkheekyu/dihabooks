import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OPTION_LIMIT, type OptionSet, type BookOption } from "@/data/offers";

interface Props {
  value: OptionSet;
  onChange: (next: OptionSet) => void;
  /** 상품 판매가. 첫 줄(기본 구성)은 이 가격을 그대로 쓴다. */
  basePrice: number;
}

const numeric = (v: string) => Number(v.replace(/[^0-9]/g, "")) || 0;
const row = "grid grid-cols-[minmax(0,1fr)_128px_32px] items-center gap-2";

/** 상품의 옵션을 입력받는다. 옵션 하나는 이름과 가격뿐이다. */
const OptionFields = ({ value, onChange, basePrice }: Props) => {
  const setExtra = (id: string, patch: Partial<BookOption>) =>
    onChange({ ...value, extras: value.extras.map((o) => (o.id === id ? { ...o, ...patch } : o)) });

  const addExtra = () =>
    onChange({ ...value, extras: [...value.extras, { id: `opt-${Date.now().toString(36)}`, label: "", price: 0 }] });

  return (
    <div className="space-y-2">
      {value.extras.length > 0 && (
        <>
          <div className={`${row} text-[11px] font-medium text-muted-foreground`}>
            <span>옵션명</span>
            <span>가격 (원)</span>
            <span />
          </div>
          {/* 첫 줄은 상품 자체다. 가격은 상품 판매가를 따라가므로 여기서 고치지 않는다. */}
          <div className={row}>
            <Input
              value={value.baseLabel}
              onChange={(e) => onChange({ ...value, baseLabel: e.target.value })}
              placeholder="전자책"
              maxLength={30}
              aria-label="기본 옵션명"
              className="text-sm"
            />
            <Input value={basePrice.toLocaleString()} disabled aria-label="기본 옵션 가격" className="text-sm tabular-nums" />
            <span />
          </div>
          {value.extras.map((o, i) => (
            <div key={o.id} className={row}>
              <Input
                value={o.label}
                onChange={(e) => setExtra(o.id, { label: e.target.value })}
                placeholder="예: 전자책 + 실전 템플릿"
                maxLength={30}
                aria-label={`옵션 ${i + 2} 이름`}
                className="text-sm"
              />
              <Input
                inputMode="numeric"
                value={o.price ? o.price.toLocaleString() : ""}
                onChange={(e) => setExtra(o.id, { price: numeric(e.target.value) })}
                placeholder="0"
                aria-label={`옵션 ${i + 2} 가격`}
                className="text-sm tabular-nums"
              />
              <button
                type="button"
                onClick={() => onChange({ ...value, extras: value.extras.filter((x) => x.id !== o.id) })}
                aria-label={`옵션 ${i + 2} 삭제`}
                className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          <p className="text-[11px] text-muted-foreground">첫 줄의 가격은 상품 판매가와 같습니다.</p>
        </>
      )}

      {value.extras.length < OPTION_LIMIT ? (
        <Button type="button" variant="outline" size="sm" className="gap-1.5 text-xs" onClick={addExtra}>
          <Plus className="h-3.5 w-3.5" /> 옵션 추가
        </Button>
      ) : (
        <p className="text-[11px] text-muted-foreground">옵션은 {OPTION_LIMIT + 1}개까지 만들 수 있습니다.</p>
      )}
    </div>
  );
};

export default OptionFields;
