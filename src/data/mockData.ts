import { Book } from "@/components/BookCard";
import { BookOpen, Youtube, Dumbbell, Handshake, Bot, Wallet, Sparkles, Palette, Megaphone, Code, LayoutGrid, CircleDollarSign, type LucideIcon } from "lucide-react";

import { asset } from "@/lib/constants";

// `label` is also the matching key for Book.category on the store/home filters,
// so renaming one here means renaming it on every book below too.
export const categories: { id: string; label: string; icon?: LucideIcon }[] = [
  { id: "all", label: "전체", icon: LayoutGrid },
  { id: "basic", label: "기초 체력", icon: Dumbbell },
  { id: "youtube", label: "유튜브", icon: Youtube },
  { id: "ai", label: "AI/자동화", icon: Bot },
  { id: "affiliate", label: "제휴 마케팅", icon: Handshake },
  { id: "income", label: "수익 인증", icon: CircleDollarSign },
];

export type HeroSlide = { id: number; image?: string; youtubeId?: string };

export const heroSlides: HeroSlide[] = [
  { id: 1, image: asset("/hero/1.png") },
  { id: 2, image: asset("/hero/2.png") },
  { id: 3, image: asset("/hero/3.png") },
];

export const sampleBooks: Book[] = [
  {
    id: "1",
    title: "쇼츠학개론 : 다채널 쇼츠의 시작부터 끝까지",
    author: "마라하기",
    price: 29000,
    originalPrice: 39000,
    rating: 4.9,
    reviewCount: 512,
    salesCount: 2150,
    category: "유튜브",
    image: asset("/books/book-01.jpg"),
    badge: "BEST_TEACHER",
    pageCount: 168,
  },
  {
    id: "2",
    title: "바이브 타로 : 타로스킬에 바이브 코딩을 입혀",
    author: "냐미",
    price: 35000,
    originalPrice: 49000,
    rating: 4.8,
    reviewCount: 143,
    salesCount: 190,
    category: "AI/자동화",
    image: asset("/books/book-02.jpg"),
    badge: "NEW",
    pageCount: 152,
  },
  {
    id: "3",
    title: "3분 스레드 ver.2 : 스레드로 월 1100만원",
    author: "이동영 마케터",
    price: 24000,
    rating: 4.7,
    reviewCount: 208,
    salesCount: 420,
    category: "제휴 마케팅",
    image: asset("/books/book-03.jpg"),
    pageCount: 120,
  },
  {
    id: "4",
    title: "폰편집 월9천쿠팡 vol.3",
    author: "임방",
    price: 19000,
    originalPrice: 29000,
    rating: 4.8,
    reviewCount: 331,
    salesCount: 660,
    category: "유튜브",
    image: asset("/books/book-04.jpg"),
    pageCount: 138,
  },
  {
    id: "5",
    title: "월억로드 : 양산형 쇼츠로 월 1억 찍고 퇴사",
    author: "임반장",
    price: 33000,
    originalPrice: 45000,
    rating: 4.9,
    reviewCount: 447,
    salesCount: 1880,
    category: "유튜브",
    image: asset("/books/book-05.jpg"),
    badge: "BEST",
    pageCount: 176,
  },
  {
    id: "6",
    title: "쇼츠학개론 : 월 1억씩 버는 쇼츠사업가로",
    author: "마라하기",
    price: 29000,
    rating: 4.9,
    reviewCount: 389,
    salesCount: 780,
    category: "유튜브",
    image: asset("/books/book-06.jpg"),
    pageCount: 160,
  },
  {
    id: "7",
    title: "이스타터 시즌9 : 무재고 무자본 이베이 셀러",
    author: "위송",
    price: 42000,
    originalPrice: 59000,
    rating: 5.0,
    reviewCount: 176,
    salesCount: 550,
    category: "제휴 마케팅",
    image: asset("/books/book-07.jpg"),
    badge: "TOP",
    pageCount: 224,
  },
  {
    id: "8",
    title: "쇼츠투벤츠 VER.4 : 유튜브로 4억, 벤츠까지",
    author: "롤루랄라러리",
    price: 49000,
    originalPrice: 69000,
    rating: 5.0,
    reviewCount: 264,
    salesCount: 820,
    category: "유튜브",
    image: asset("/books/book-08.jpg"),
    badge: "TOP",
    pageCount: 240,
  },
  {
    id: "9",
    title: "폰편집 월9천쿠팡 vol.3 : 쿠파스 월 9천",
    author: "임방",
    price: 21000,
    originalPrice: 31000,
    rating: 4.8,
    reviewCount: 298,
    salesCount: 600,
    category: "유튜브",
    image: asset("/books/book-09.jpg"),
    pageCount: 142,
  },
  {
    id: "10",
    title: "프리쇼츠 자동화 Ver.2 : 나 대신 돌아가는 쇼츠 공장",
    author: "은군주",
    price: 39000,
    originalPrice: 52000,
    rating: 4.9,
    reviewCount: 187,
    salesCount: 790,
    category: "AI/자동화",
    image: asset("/books/book-10.jpg"),
    badge: "BEST",
    pageCount: 198,
  },
  {
    id: "11",
    title: "사알못 사주자동화 ver.2 : 온라인 사주점포 자동화",
    author: "카라반",
    price: 27000,
    rating: 4.7,
    reviewCount: 152,
    salesCount: 300,
    category: "AI/자동화",
    image: asset("/books/book-11.jpg"),
    pageCount: 134,
  },
  {
    id: "12",
    title: "클릭-커넥터 : 클릭이 수익으로 연결된다",
    author: "나미",
    price: 31000,
    originalPrice: 42000,
    rating: 4.8,
    reviewCount: 219,
    salesCount: 280,
    category: "제휴 마케팅",
    image: asset("/books/book-12.jpg"),
    badge: "NEW",
    pageCount: 150,
  },
  {
    id: "13",
    title: "AI 뮤직 자동화 롱폼 ver.3",
    author: "유쾌한 게르보",
    price: 37000,
    originalPrice: 49000,
    rating: 4.9,
    reviewCount: 173,
    salesCount: 350,
    category: "AI/자동화",
    image: asset("/books/book-13.jpg"),
    pageCount: 186,
  },
];

/** 상품 페이지 '작가 소개'에 밝혀야 하는 판매자(작가) 정보. */
export type SellerInfo = {
  nickname: string;
  freelancer: boolean;
  businessName: string;
  representative: string;
  businessNumber: string;
  sellerPhone: string;
  sellerEmail: string;
};

/**
 * 작가별 판매자 정보(데모 값). 상품 페이지 작가 소개에는 그 상품을 쓴 작가의 정보가 나온다.
 * 실제로는 작가가 '작가 프로필 설정 > 판매자 정보'에 입력한 값이다.
 *
 * 전부 사업자 형식 예시다. 상호명·대표자명·사업자등록번호·연락처는 임의로 만든 견본이며
 * 실제 작가의 정보가 아니다. 이메일도 모두 example.com이다.
 */
const business = (
  nickname: string, businessName: string, representative: string,
  businessNumber: string, sellerPhone: string, sellerEmail: string,
): SellerInfo => ({
  nickname, freelancer: false, businessName, representative, businessNumber, sellerPhone, sellerEmail,
});

export const sellerByAuthor: Record<string, SellerInfo> = {
  "마라하기": business("마라하기", "쇼츠랩", "김도윤", "211-38-40517", "070-4812-3301", "contact@shortslab.example.com"),
  "냐미": business("냐미", "타로앤코드", "이서연", "305-12-88741", "070-7715-2046", "hello@tarotcode.example.com"),
  "이동영 마케터": business("이동영 마케터", "스레드웍스", "박준호", "614-20-35198", "070-5023-8814", "biz@threadworks.example.com"),
  "임방": business("임방", "방방스튜디오", "최민재", "418-27-30962", "070-8130-4472", "studio@bangbang.example.com"),
  "임반장": business("임반장", "월억컴퍼니", "정하윤", "129-81-55307", "070-4409-1185", "help@wolukco.example.com"),
  "위송": business("위송", "글로벌셀러랩", "강지훈", "220-45-19873", "070-6621-9037", "support@globalseller.example.com"),
  "롤루랄라러리": business("롤루랄라러리", "벤츠미디어", "윤서진", "314-66-02489", "070-3398-5560", "contact@benzmedia.example.com"),
  "은군주": business("은군주", "오토쇼츠", "한지민", "507-33-71640", "070-2256-7718", "auto@autoshorts.example.com"),
  "카라반": business("카라반", "사주랩", "오태경", "138-09-64215", "070-9914-3302", "info@sajulab.example.com"),
  "나미": business("나미", "클릭커넥트", "신유나", "612-24-37058", "070-4471-6629", "biz@clickconnect.example.com"),
  "유쾌한 게르보": business("유쾌한 게르보", "게르보뮤직", "임채원", "402-58-91736", "070-8852-0147", "music@gerbo.example.com"),
};

/** 데모용 구매 내역. 구매 내역 화면과 1:1 문의(구매자 전용)에서 함께 사용. */
export const mockPurchases = [
  {
    id: "ORD-20260315-001",
    bookId: "1",
    date: "2026.03.15 14:32",
    status: "confirmed" as const,
    price: 19000,
    hasReview: false,
  },
  {
    id: "ORD-20260310-002",
    bookId: "3",
    date: "2026.03.10 09:15",
    status: "confirmed" as const,
    price: 39000,
    hasReview: true,
  },
  {
    id: "ORD-20260301-003",
    bookId: "5",
    date: "2026.03.01 18:44",
    status: "confirmed" as const,
    price: 25000,
    hasReview: false,
  },
];

export const reviews = [
  {
    id: 1,
    title: "카드값 200만원에서 저축 200만원이 되기까지",
    content: "매달 무엇가 사치를 부리는 것도 아니고 2만, 3만원... 소소히 모으니까 돈에의 없었다 하지만, 돈을 불리는건 정말인지한 게발파라인 가계학자...",
    author: "성공환불입님",
    avatar: "성",
    rating: 5.0,
    date: "2026.08.06",
  },
  {
    id: 2,
    title: "재테크기초반 듣기 전 돈 버리는 짓만 하고있었어",
    content: "근데 강의를 듣자마자 출자마자 호통케이텔었어요. 이 별로 아니라 나였다미팅이게랄 맞전 감님들은 모라고 만물 맞지 기초의한 방법을 더 다순한 방법으로 할 더시...",
    author: "수리짱이님",
    avatar: "수",
    rating: 5.0,
    date: "2026.08.05",
  },
  {
    id: 3,
    title: "유튜브 보다가 여기까지 강의까지 다 수강",
    content: "재테크기초반절을 듣기 실고, 전반적으로 직기 보면 배움에 뺐수록 '이거지라기'",
    author: "달박님",
    avatar: "달",
    rating: 5.0,
    date: "2026.08.03",
  },
  {
    id: 4,
    title: "퇴근 후 30분 투자로 부수입 만들기 성공",
    content: "직장 다니면서도 할 수 있을까 반신반의했는데, 커리큘럼대로 하나씩 따라가니 3개월 만에 첫 수익이 났어요. 막연했던 게 구체적인 실행으로 바뀐 게 가장 큰 변화입니다.",
    author: "퇴근왕님",
    avatar: "퇴",
    rating: 5.0,
    date: "2026.07.31",
  },
  {
    id: 5,
    title: "돈 공부 처음인데도 끝까지 완강했어요",
    content: "숫자만 봐도 머리 아팠는데 설명이 쉬워서 부담 없이 들었습니다. 지금은 가계부도 쓰고 소액이지만 투자도 시작했어요. 시작이 반이라는 말 실감 중입니다.",
    author: "초보탈출님",
    avatar: "초",
    rating: 4.9,
    date: "2026.07.28",
  },
  {
    id: 6,
    title: "빚부터 갚는 순서, 이제야 제대로 알았습니다",
    content: "무작정 아끼기만 했지 순서가 틀렸더라고요. 강의 듣고 상환 계획을 다시 짜니 이자 부담이 확 줄었어요. 진작 들을걸 하는 후회가 들 정도입니다.",
    author: "절약러님",
    avatar: "절",
    rating: 5.0,
    date: "2026.07.24",
  },
  {
    id: 7,
    title: "1:1 상담 덕분에 방향을 잡았어요",
    content: "혼자 하면 자꾸 흔들렸는데, 상담에서 제 상황에 맞는 조언을 받으니 확신이 생겼습니다. 지금은 목표 금액을 정해두고 꾸준히 모으는 중이에요.",
    author: "방향잡음님",
    avatar: "방",
    rating: 5.0,
    date: "2026.07.21",
  },
  {
    id: 8,
    title: "소액으로 시작한 투자, 습관이 됐습니다",
    content: "큰돈 없어도 된다는 말이 진짜였어요. 매주 조금씩 넣는 습관이 생기니 통장 잔고가 눈에 띄게 달라졌습니다. 무엇보다 돈에 대한 불안이 줄었어요.",
    author: "꾸준함님",
    avatar: "꾸",
    rating: 4.8,
    date: "2026.07.17",
  },
];

/** 데모용 쿠폰. 관리자 프로모션 화면과 주문서의 쿠폰 코드 입력이 같은 목록을 쓴다. */
export const mockCoupons = [
  { id: "C-001", name: "신규 가입 10% 할인", code: "WELCOME10", type: "percent", value: 10, minPurchase: 10000, used: 124, total: 500, startDate: "2026-01-01", endDate: "2026-06-30", status: "활성" },
  { id: "C-002", name: "봄맞이 3000원 할인", code: "SPRING3K", type: "fixed", value: 3000, minPurchase: 15000, used: 89, total: 200, startDate: "2026-03-01", endDate: "2026-04-30", status: "활성" },
  { id: "C-003", name: "VIP 20% 할인", code: "VIP20", type: "percent", value: 20, minPurchase: 20000, used: 15, total: 50, startDate: "2026-02-01", endDate: "2026-12-31", status: "활성" },
  { id: "C-004", name: "설날 이벤트", code: "NEWYEAR", type: "percent", value: 15, minPurchase: 10000, used: 300, total: 300, startDate: "2026-01-25", endDate: "2026-02-10", status: "만료" },
];
