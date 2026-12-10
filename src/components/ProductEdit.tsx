import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { OfferSettingsForm } from "@/components/OfferSettings";
import { sampleBooks } from "@/data/mockData";

interface Props {
  bookId: string;
  scope: "author" | "admin";
  /** 목록으로 돌아갈 주소. */
  backTo: string;
}

/**
 * 상품 수정 화면. 옵션·범프오더·결제 후 추천처럼 상품에 붙는 판매 설정을 여기서 한다.
 * 제목·표지·PDF 같은 기본 정보 수정은 아직 운영 화면을 옮기지 못해 요약만 보여 준다.
 */
const ProductEdit = ({ bookId, scope, backTo }: Props) => {
  const book = sampleBooks.find((b) => b.id === bookId);

  if (!book) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm text-muted-foreground">상품을 찾을 수 없습니다.</p>
        <Link to={backTo} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">목록으로</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-4">
      <div>
        <Link to={backTo} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> {scope === "admin" ? "상품 관리" : "전자책 관리"}
        </Link>
        <h1 className="mt-2 text-2xl font-bold">{scope === "admin" ? "상품 수정" : "전자책 수정"}</h1>
      </div>

      <div className="flex items-center gap-4 rounded-xl border border-border bg-background p-4">
        <div className="h-20 w-14 shrink-0 overflow-hidden rounded-md bg-secondary ring-1 ring-border-subtle">
          <img src={book.image} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{book.title}</p>
          <p className="mt-1 text-xs text-muted-foreground">{book.author} · {book.category}</p>
          <p className="mt-1 text-sm font-bold tabular-nums">{book.price.toLocaleString()}원</p>
        </div>
        <Link
          to={`/book/${book.slug ?? book.id}`}
          className="shrink-0 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-secondary"
        >
          상품 페이지
        </Link>
      </div>

      {/* 상품이 바뀌면 입력 중이던 값도 새로 시작한다. */}
      <OfferSettingsForm key={book.id} book={book} scope={scope} />
    </div>
  );
};

export default ProductEdit;
