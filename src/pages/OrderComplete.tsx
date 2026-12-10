import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, BookOpen, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { sampleBooks } from "@/data/mockData";
import { useOffers } from "@/data/offers";
import { readAfterOffer } from "@/lib/orders";

const OrderComplete = () => {
  const location = useLocation();
  const state = location.state as { orderId?: string; total?: number; itemCount?: number } | null;

  

  const orderId = state?.orderId || "ORD-XXXXXXXX-000";
  const total = state?.total || 0;
  const itemCount = state?.itemCount || 0;
  // 결제 후 오퍼 — 결제할 때 받은 자격에 적힌 책과 가격을, 만료 시각까지만 보여 준다.
  const { platform } = useOffers();
  const [ticket] = useState(readAfterOffer);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!ticket) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [ticket]);
  const remaining = ticket ? Math.max(0, Math.ceil((ticket.expiresAt - now) / 1000)) : 0;
  const offers = remaining > 0 && ticket
    ? ticket.offers.flatMap((o) => {
        const book = sampleBooks.find((b) => b.id === o.bookId);
        return book ? [{ book, price: o.price }] : [];
      })
    : [];
  const clock = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col items-center px-4 py-10 tablet:py-16">
        <div className="w-full max-w-md text-center">
          {/* Success icon */}
          <div className="mx-auto w-16 h-16 tablet:w-20 tablet:h-20 rounded-full bg-green-100 flex items-center justify-center mb-5">
            <CheckCircle2 className="h-8 w-8 tablet:h-10 tablet:w-10 text-green-600" />
          </div>

          <h1 className="text-xl tablet:text-2xl font-bold mb-2">결제가 완료되었습니다!</h1>
          <p className="text-sm text-muted-foreground mb-6">
            구매하신 전자책은 내 서재에서 바로 읽으실 수 있습니다.
          </p>

          {/* Order summary card */}
          <div className="rounded-xl border border-border p-4 tablet:p-5 text-left mb-6">
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">주문번호</span>
                <span className="font-medium">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">주문 상품</span>
                <span className="font-medium">{itemCount}건</span>
              </div>
              <div className="h-px bg-border" />
              <div className="flex justify-between font-bold">
                <span>결제 금액</span>
                <span className="text-primary">{total.toLocaleString()}원</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2.5">
            <Link to="/library">
              <Button className="w-full rounded-lg gap-2" size="lg">
                <BookOpen className="h-4 w-4" />
                내 서재로 가기
              </Button>
            </Link>
            <Link to="/store">
              <Button variant="outline" className="w-full rounded-lg gap-2" size="lg">
                <ShoppingBag className="h-4 w-4" />
                스토어 계속 둘러보기
              </Button>
            </Link>
          </div>

          <Link to="/purchases" className="inline-block mt-4 text-xs text-muted-foreground underline hover:text-foreground transition-colors">
            구매 내역 보기
          </Link>
        </div>

        {/* 결제 후 오퍼 */}
        {offers.length > 0 && (
          <section className="mt-12 w-full max-w-3xl border-t border-border pt-8 tablet:mt-16 tablet:pt-10">
            <div className="text-center">
              <span className="inline-block rounded-md bg-destructive/10 px-2 py-0.5 text-[11px] font-bold text-destructive">
                구매 감사 {platform.afterDiscount}% 할인
              </span>
              <h2 className="mt-2 text-lg font-bold tablet:text-xl">함께 읽으면 좋은 전자책</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                <span className="font-semibold tabular-nums text-destructive">{clock}</span> 안에 구매할 때만 적용되는 가격입니다.
              </p>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-3 tablet:grid-cols-3 tablet:gap-4">
              {offers.map(({ book, price }) => (
                <li key={book.id} className="flex gap-3 rounded-xl border border-border p-3 tablet:flex-col tablet:p-4">
                  <Link
                    to={`/book/${book.id}`}
                    className="block w-24 shrink-0 overflow-hidden rounded-lg bg-[#f4f4f6] tablet:w-full"
                  >
                    <img src={book.image} alt="" className="aspect-[4/3] w-full object-contain" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col text-left">
                    <Link to={`/book/${book.id}`} className="line-clamp-2 text-sm font-semibold leading-snug hover:underline">
                      {book.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted-foreground">{book.author}</p>
                    <p className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5">
                      <span className="text-xs text-muted-foreground line-through">{book.price.toLocaleString()}원</span>
                      <span className="text-sm font-bold text-destructive">{price.toLocaleString()}원</span>
                    </p>
                    <Link to={`/checkout?book=${book.id}&offer=after`} className="mt-auto pt-3">
                      <Button variant="outline" size="sm" className="w-full rounded-lg">
                        이 가격에 구매하기
                      </Button>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default OrderComplete;
