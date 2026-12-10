import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeft, ShieldCheck, CreditCard, CheckCircle2, TicketPercent, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { sampleBooks, mockCoupons } from "@/data/mockData";
import { markPurchased, purchasedIds } from "@/lib/purchased";
import { recordOrder, readAfterOffer, issueAfterOffer, consumeAfterOffer, type LineSource } from "@/lib/orders";
import { asset } from "@/lib/constants";
import { useOffers, getOptions, getBumpOffer, getAfterPurchaseOffers } from "@/data/offers";

import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

interface OrderItem {
  id: string;
  title: string;
  author: string;
  price: number;
  image: string;
  /** 옵션명이나 '함께 구매'처럼 제목 아래에 붙는 설명. */
  note?: string;
  /** 어떤 경로로 담겼는지. 주문 기록에 남겨 추가 판매 성과를 센다. */
  source: LineSource;
}

const mockOrderItems: OrderItem[] = [
  { id: "1", title: "유튜브 알고리즘 마스터: 구독자 0에서 10만까지", author: "크리에이터 김", price: 19000, image: hero1, source: "direct" },
  { id: "3", title: "ChatGPT와 자동화로 월 300만원 파이프라인 구축", author: "AI 전문가", price: 39000, image: hero3, source: "direct" },
  { id: "5", title: "퇴사 후 한 달 만에 월 수익 300만원 달성한 비결", author: "프리랜서 후기", price: 25000, image: hero2, source: "direct" },
];

// 간편결제는 각 서비스의 공식 로고를 쓴다. 카카오페이는 검정 로고를 카카오 노랑 배지 위에 올린다.
const paymentMethods = [
  { id: "card", label: "신용/체크카드" },
  { id: "kakao", label: "카카오페이" },
  { id: "toss", label: "토스페이" },
];

const paymentLogo = (id: string, selected: boolean) => {
  if (id === "kakao") {
    return (
      <span className="flex h-6 shrink-0 items-center rounded-full bg-[#ffeb00] px-2">
        <img src={asset("/brand/pay/kakaopay.png")} alt="" className="h-3 w-auto" />
      </span>
    );
  }
  if (id === "toss") {
    return <img src={asset("/brand/pay/toss.svg")} alt="" className="h-4 w-auto shrink-0" />;
  }
  return <CreditCard className={`h-5 w-5 shrink-0 ${selected ? "text-primary" : "text-muted-foreground"}`} />;
};

const Checkout = () => {
  const navigate = useNavigate();
  const { user, isLoggedIn } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState("card");
  // 구매자 정보(이름·이메일·연락처)는 카카오 로그인으로 받은 회원 정보라 주문서에서는 고칠 수 없다.
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<(typeof mockCoupons)[number] | null>(null);
  const [couponError, setCouponError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // 상품 페이지의 '구매하기'는 ?book=<id>로 넘어온다. 없으면 장바구니 주문으로 본다.
  const [searchParams] = useSearchParams();
  const book = sampleBooks.find((b) => b.id === searchParams.get("book"));
  const offers = useOffers();
  const bookId = book?.id;
  // 옵션(?option=)을 골라 왔으면 그 가격으로 담는다.
  const option = book ? getOptions(offers, book).find((o) => o.id === searchParams.get("option")) : undefined;
  // 결제 후 오퍼(?offer=after)는 결제 완료 때 받은 자격이 살아 있을 때만 할인가로 담긴다.
  // 주소만 붙여서는 할인되지 않고, 시간이 지났으면 원래 가격으로 담긴다. 가격은 주문서를 연 시점 기준으로 고정한다.
  const wantsAfterOffer = searchParams.get("offer") === "after";
  const afterPrice = useMemo(
    () => (bookId && wantsAfterOffer ? readAfterOffer()?.offers.find((o) => o.bookId === bookId)?.price : undefined),
    [bookId, wantsAfterOffer],
  );
  const fromAfterOffer = afterPrice !== undefined;
  const offerExpired = wantsAfterOffer && !fromAfterOffer;
  // 범프오더 — 체크하면 주문 상품에 같이 담긴다. 상품 하나를 바로 살 때만 권하고, 이미 가진 책은 권하지 않는다.
  const bump = book && !wantsAfterOffer ? getBumpOffer(offers, book.id, purchasedIds()) : null;
  const [bumpAdded, setBumpAdded] = useState(false);

  const baseItems: OrderItem[] = book
    ? [{
        id: book.id,
        title: book.title,
        author: book.author,
        price: afterPrice ?? option?.price ?? book.price,
        image: book.image,
        note: fromAfterOffer ? `구매 감사 ${offers.platform.afterDiscount}% 할인` : option?.label,
        // 기본 구성은 일반 판매로, 추가 옵션만 옵션 판매로 센다.
        source: fromAfterOffer ? "after" : option && option.id !== "basic" ? "option" : "direct",
      }]
    : mockOrderItems;
  const items: OrderItem[] = bump && bumpAdded
    ? [...baseItems, { id: bump.book.id, title: bump.book.title, author: bump.book.author, price: bump.price, image: bump.book.image, note: "함께 구매", source: "bump" }]
    : baseItems;
  const backTo = book ? `/book/${book.id}` : "/cart";

  const subtotal = items.reduce((sum, i) => sum + i.price, 0);
  const discount = appliedCoupon
    ? Math.min(
        subtotal,
        appliedCoupon.type === "percent"
          ? Math.floor((subtotal * appliedCoupon.value) / 100)
          : appliedCoupon.value,
      )
    : 0;
  const total = subtotal - discount;

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) return;
    const coupon = mockCoupons.find((c) => c.code === code);
    if (!coupon) {
      setCouponError("유효하지 않은 쿠폰 코드입니다.");
    } else if (coupon.status !== "활성") {
      setCouponError("사용 기간이 지난 쿠폰입니다.");
    } else if (subtotal < coupon.minPurchase) {
      setCouponError(`${coupon.minPurchase.toLocaleString()}원 이상 구매할 때 쓸 수 있는 쿠폰입니다.`);
    } else {
      setAppliedCoupon(coupon);
      setCouponError("");
      setCouponCode("");
    }
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const ids = items.map((i) => i.id);
      const orderId = recordOrder(
        items.map((i) => ({ bookId: i.id, title: i.title, author: i.author, price: i.price, source: i.source, note: i.note })),
        discount,
        total,
      );
      if (fromAfterOffer) {
        // 오퍼로 산 주문 뒤에는 새 오퍼를 또 띄우지 않는다. 남은 책만 만료 시각까지 유지한다.
        consumeAfterOffer(ids);
      } else {
        const next = getAfterPurchaseOffers(offers, ids, purchasedIds());
        issueAfterOffer(next.map((o) => ({ bookId: o.book.id, price: o.price })), offers.platform.afterMinutes);
      }
      markPurchased(ids);
      navigate("/order-complete", { state: { orderId, total, itemCount: items.length } });
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container px-4 py-4 tablet:py-8 pb-32 tablet:pb-8">
        {/* Title */}
        <div className="flex items-center gap-2 mb-5 tablet:mb-6">
          <Link to={backTo} aria-label="이전으로" className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-lg tablet:text-2xl font-bold">주문서</h1>
        </div>

        <div className="flex flex-col desktop:flex-row gap-5 desktop:gap-8 max-w-5xl mx-auto">
          {/* Left: Order details */}
          <div className="flex-1 min-w-0 space-y-5">
            {/* Buyer info */}
            <section className="rounded-xl border border-border p-4 tablet:p-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-sm font-bold">구매자 정보</h2>
                <Link to="/profile/edit" className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground">
                  회원 정보 수정
                </Link>
              </div>
              <div className="space-y-3">
                <div>
                  <Label className="text-xs text-muted-foreground">이름</Label>
                  <Input value={user?.name || ""} disabled className="mt-1" />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">이메일</Label>
                  <Input value={user?.email || ""} disabled className="mt-1" />
                  <p className="text-[11px] text-muted-foreground mt-1">구매 완료 후 이 이메일로 영수증이 발송됩니다.</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">연락처</Label>
                  <Input value={user?.phone || ""} disabled className="mt-1" />
                </div>
              </div>
            </section>

            {/* Order items */}
            <section className="rounded-xl border border-border p-4 tablet:p-5">
              <h2 className="text-sm font-bold mb-3">주문 상품 <span className="text-muted-foreground font-normal">({items.length})</span></h2>
              {offerExpired && (
                <p role="status" className="mb-3 rounded-lg bg-secondary/60 px-3 py-2 text-xs text-muted-foreground">
                  할인 오퍼의 유효 시간이 지나 원래 가격으로 담겼습니다.
                </p>
              )}
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-14 h-14 tablet:w-16 tablet:h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <p className="text-sm font-medium line-clamp-2 leading-snug">{item.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {item.author}
                        {item.note && <span className="text-primary"> · {item.note}</span>}
                      </p>
                      <p className="text-sm font-bold mt-1">{item.price.toLocaleString()}원</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 범프오더 — 체크 한 번으로 같이 담는 추가 상품 */}
            {bump && (
              <label
                className={`block cursor-pointer rounded-xl border-2 border-dashed p-4 tablet:p-5 transition-colors ${
                  bumpAdded ? "border-primary bg-primary/5" : "border-primary/40 hover:border-primary"
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={bumpAdded}
                  onChange={(e) => setBumpAdded(e.target.checked)}
                />
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${
                      bumpAdded ? "border-primary bg-primary text-primary-foreground" : "border-primary/50 bg-background"
                    }`}
                  >
                    {bumpAdded && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <span className="text-sm font-bold">네, 함께 구매할게요</span>
                  <span className="ml-auto rounded-md bg-destructive/10 px-2 py-0.5 text-[11px] font-bold text-destructive">
                    {bump.headline}
                  </span>
                </div>
                <div className="mt-3 flex gap-3">
                  <img
                    src={bump.book.image}
                    alt=""
                    className="h-14 w-14 shrink-0 rounded-lg bg-secondary object-cover tablet:h-16 tablet:w-16"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-medium leading-snug">{bump.book.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{bump.description}</p>
                    <p className="mt-1.5 flex items-baseline gap-1.5">
                      <span className="text-xs text-muted-foreground line-through">{bump.book.price.toLocaleString()}원</span>
                      <span className="text-sm font-bold text-destructive">+{bump.price.toLocaleString()}원</span>
                    </p>
                  </div>
                </div>
              </label>
            )}

            {/* Coupon */}
            <section className="rounded-xl border border-border p-4 tablet:p-5">
              <h2 className="text-sm font-bold mb-3">쿠폰</h2>
              {appliedCoupon ? (
                <div className="flex items-center gap-3 rounded-lg border border-primary/30 bg-primary/5 px-3.5 py-3">
                  <TicketPercent className="h-5 w-5 shrink-0 text-primary" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{appliedCoupon.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {appliedCoupon.code} · {discount.toLocaleString()}원 할인
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAppliedCoupon(null)}
                    aria-label="쿠폰 적용 취소"
                    className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <Input
                      placeholder="쿠폰 번호를 입력하세요"
                      value={couponCode}
                      onChange={(e) => { setCouponCode(e.target.value); setCouponError(""); }}
                      onKeyDown={(e) => { if (e.key === "Enter") applyCoupon(); }}
                      aria-label="쿠폰 번호"
                      aria-invalid={!!couponError}
                      className="flex-1 uppercase placeholder:normal-case"
                    />
                    <Button
                      variant="outline"
                      size="default"
                      className="shrink-0 rounded-lg text-sm"
                      disabled={!couponCode.trim()}
                      onClick={applyCoupon}
                    >
                      적용
                    </Button>
                  </div>
                  {couponError && <p role="alert" className="mt-2 text-xs text-destructive">{couponError}</p>}
                </>
              )}
            </section>

            {/* Payment method */}
            <section className="rounded-xl border border-border p-4 tablet:p-5">
              <h2 className="text-sm font-bold mb-3">결제 수단</h2>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid grid-cols-1 tablet:grid-cols-3 gap-2">
                {paymentMethods.map((method) => {
                  const isSelected = paymentMethod === method.id;
                  return (
                    <label
                      key={method.id}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-muted-foreground/30"
                      }`}
                    >
                      <RadioGroupItem value={method.id} className="sr-only" />
                      {paymentLogo(method.id, isSelected)}
                      <span className={`text-sm ${isSelected ? "font-semibold" : ""}`}>{method.label}</span>
                      {isSelected && <CheckCircle2 className="h-4 w-4 text-primary ml-auto" />}
                    </label>
                  );
                })}
              </RadioGroup>
            </section>
          </div>

          {/* Right: Payment summary (desktop) */}
          <div className="hidden desktop:block w-80 shrink-0">
            <div className="rounded-xl border border-border p-5 sticky top-24">
              <h3 className="font-bold text-sm mb-4">결제 요약</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">상품 금액</span>
                  <span>{subtotal.toLocaleString()}원</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">쿠폰 할인</span>
                  <span className={discount ? "text-primary" : ""}>-{discount.toLocaleString()}원</span>
                </div>
                <div className="h-px bg-border my-3" />
                <div className="flex justify-between font-bold text-base">
                  <span>총 결제 금액</span>
                  <span className="text-primary text-lg">{total.toLocaleString()}원</span>
                </div>
              </div>

              <Button
                className="w-full mt-5 rounded-lg bg-foreground text-background hover:bg-foreground/90"
                size="lg"
                disabled={isProcessing}
                onClick={handlePayment}
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                    처리 중...
                  </span>
                ) : (
                  `${total.toLocaleString()}원 결제하기`
                )}
              </Button>

              <div className="flex items-center justify-center gap-1.5 mt-3 text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3 w-3" />
                안전한 결제가 보장됩니다
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile fixed bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 desktop:hidden border-t border-border bg-background p-4 safe-bottom z-40">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">총 {items.length}건</span>
          <span className="font-bold text-primary">{total.toLocaleString()}원</span>
        </div>
        <Button
          className="w-full rounded-lg bg-foreground text-background hover:bg-foreground/90"
          size="lg"
          disabled={isProcessing}
          onClick={handlePayment}
        >
          {isProcessing ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
              처리 중...
            </span>
          ) : (
            `${total.toLocaleString()}원 결제하기`
          )}
        </Button>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
