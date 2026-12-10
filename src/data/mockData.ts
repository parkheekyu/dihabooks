import { Book } from "@/components/BookCard";
import { BookOpen, Youtube, Dumbbell, Handshake, Bot, Wallet, Sparkles, Palette, Megaphone, Code, LayoutGrid, CircleDollarSign, type LucideIcon } from "lucide-react";

import { asset } from "@/lib/constants";

// `label` is also the matching key for Book.category on the store/home filters,
// so renaming one here means renaming it on every book below too.
export const categories: { id: string; label: string; icon?: LucideIcon }[] = [
  { id: "all", label: "전체", icon: LayoutGrid },
  { id: "basic", label: "수익화 기초", icon: Dumbbell },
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

/**
 * 실제 서비스(dihabooks.com) 스토어에 공개된 상품 목록과 같다. 2026-12-10 기준.
 * 제목·작가·가격·카테고리·별점·후기 수·표지는 스토어에 보이는 값 그대로다.
 * salesCount는 공개된 값이 아니라서, 정렬에만 쓰도록 후기 수를 대신 넣어 뒀다.
 */
export const sampleBooks: Book[] = [
  { id: "1", slug: "ebook-ge8qtu", title: "그라운드의 인스타그램 캐러셀 마스터즈 (🥇베스트셀러, 얼리버드 할인)", author: "그라운드", price: 299000, rating: 5, reviewCount: 570, salesCount: 570, category: "제휴 마케팅", image: asset("/books/ebook-ge8qtu.jpg"), badge: "BEST_TEACHER" },
  { id: "2", slug: "ebook-ghno3r", title: "딸깍이 제일 쉬웠어요 (🥇베스트셀러)", author: "데헷이", price: 299000, rating: 5, reviewCount: 608, salesCount: 608, category: "유튜브", image: asset("/books/ebook-ghno3r.jpg") },
  { id: "3", slug: "ebook-simg", title: "예능 쇼츠 설계자 (🥇베스트셀러)", author: "심금", price: 249000, rating: 5, reviewCount: 106, salesCount: 106, category: "유튜브", image: asset("/books/ebook-simg.jpg") },
  { id: "4", slug: "ebook-l8o0ev", title: "딸깍 야담으로 유튜브 자력수창", author: "반포자이가즈아", price: 299000, rating: 5, reviewCount: 58, salesCount: 58, category: "유튜브", image: asset("/books/ebook-l8o0ev.jpg") },
  { id: "5", slug: "boojaprogra", title: "유튜브 '연좌제' 방지 완벽 가이드", author: "부자프로그램", price: 249000, rating: 5, reviewCount: 10, salesCount: 10, category: "유튜브", image: asset("/books/boojaprogra.jpg") },
  { id: "6", slug: "you-can-youtube", title: "야! 너도 유튜브 할 수 있어", author: "악싱", price: 179000, rating: 5, reviewCount: 98, salesCount: 98, category: "유튜브", image: asset("/books/you-can-youtube.jpg") },
  { id: "7", slug: "auto-upload-secret-earlybird", title: "나만 모르는, 자동업로드 시크릿", author: "쇼츠열공", price: 149000, rating: 5, reviewCount: 10, salesCount: 10, category: "AI/자동화", image: asset("/books/auto-upload-secret-earlybird.jpg") },
  { id: "8", slug: "4000-ai-roadmap", title: "4000의 AI 수익화 로드맵 (본편 + 참고편)", author: "4000", price: 199000, rating: 5, reviewCount: 12, salesCount: 12, category: "AI/자동화", image: asset("/books/4000-ai-roadmap.jpg") },
  { id: "9", slug: "ebook-cayanne", title: "[스마트 유튜브] AI 운영 자동화 (🥇베스트셀러, 얼리버드 할인)", author: "카이안", price: 199000, rating: 5, reviewCount: 130, salesCount: 130, category: "AI/자동화", image: asset("/books/ebook-cayanne.jpg") },
  { id: "10", slug: "ourspace", title: "덜 쓰고 더 버는 유튜브 (🥇베스트셀러)", author: "우리은하", price: 299000, rating: 5, reviewCount: 688, salesCount: 688, category: "유튜브", image: asset("/books/ourspace.jpg") },
  { id: "11", slug: "ebook-yz9xo2", title: "연예인 쇼츠 최적화의 비밀 (이론편 + 실전편)", author: "윤쉼표", price: 249000, rating: 5, reviewCount: 135, salesCount: 135, category: "유튜브", image: asset("/books/ebook-yz9xo2.jpg") },
  { id: "12", slug: "conja-ai-auto", title: "AI 자동화 교과서", author: "콘자", price: 299000, rating: 5, reviewCount: 23, salesCount: 23, category: "AI/자동화", image: asset("/books/conja-ai-auto.jpg") },
  { id: "13", slug: "selfmadeyt", title: "날먹 유튜브 수익창출(링링권법, 🥇베스트셀러)", author: "밍구링링", price: 299000, rating: 5, reviewCount: 653, salesCount: 653, category: "유튜브", image: asset("/books/selfmadeyt.jpg") },
  { id: "14", slug: "ebook-p93nmy", title: "아직도 쿠팡 파트너스 하세요?", author: "퇴사한 샐리", price: 149000, rating: 4.9, reviewCount: 27, salesCount: 27, category: "제휴 마케팅", image: asset("/books/ebook-p93nmy.jpg") },
  { id: "15", slug: "0-ai", title: "저작권0% 돈 되는 AI 여행 쇼츠 (🥇베스트셀러)", author: "쇼린이, 댕근이", price: 249000, rating: 5, reviewCount: 175, salesCount: 175, category: "제휴 마케팅", image: asset("/books/0-ai.jpg") },
  { id: "16", slug: "ebook-dv4m32", title: "쇼츠 키워드 해킹", author: "지대디", price: 249000, rating: 5, reviewCount: 11, salesCount: 11, category: "유튜브", image: asset("/books/ebook-dv4m32.jpg") },
  { id: "17", slug: "ebook-bl38ga", title: "아직도 손으로 편집하세요? (🥇베스트셀러)", author: "도롱이", price: 299000, rating: 5, reviewCount: 208, salesCount: 208, category: "AI/자동화", image: asset("/books/ebook-bl38ga.jpg") },
  { id: "18", slug: "ebook-3piuaz", title: "영드짜 예능 뽀개기 (🥇베스트셀러)", author: "라필", price: 249000, rating: 5, reviewCount: 74, salesCount: 74, category: "유튜브", image: asset("/books/ebook-3piuaz.jpg") },
  { id: "19", slug: "ebook-62xqz6", title: "1등 쇼츠 기획 마스터 가이드", author: "너무재밌어", price: 219000, rating: 5, reviewCount: 20, salesCount: 20, category: "유튜브", image: asset("/books/ebook-62xqz6.jpg") },
  { id: "20", slug: "ebook-ground", title: "유튜브 마스터즈", author: "그라운드", price: 219000, rating: 5, reviewCount: 14, salesCount: 14, category: "유튜브", image: asset("/books/ebook-ground.jpg"), badge: "BEST_TEACHER" },
  { id: "21", slug: "ebook-3wogwh", title: "다채널 설계자", author: "양봉여리", price: 299000, rating: 4.5, reviewCount: 11, salesCount: 11, category: "유튜브", image: asset("/books/ebook-3wogwh.jpg") },
  { id: "22", slug: "ebook-l7e7lk", title: "1분날먹형 제대로 해보자", author: "에센", price: 299000, rating: 5, reviewCount: 22, salesCount: 22, category: "유튜브", image: asset("/books/ebook-l7e7lk.jpg") },
  { id: "23", slug: "ebook-g6sywn", title: "저작권 박살내기 (🥇베스트셀러)", author: "슈드종신자", price: 249000, rating: 5, reviewCount: 112, salesCount: 112, category: "유튜브", image: asset("/books/ebook-g6sywn.jpg") },
  { id: "24", slug: "ebook-jaybit", title: "월천 실크로드", author: "JayBIT", price: 299000, rating: 5, reviewCount: 13, salesCount: 13, category: "유튜브", image: asset("/books/ebook-jaybit.jpg") },
  { id: "25", slug: "ebook-osltkw", title: "4주 완성, 수익화 초보 탈출하기", author: "디하클 코치 두두", price: 49000, rating: 5, reviewCount: 2, salesCount: 2, category: "수익화 기초", image: asset("/books/ebook-osltkw.jpg") },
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
  "그라운드": business("그라운드", "쇼츠랩", "김도윤", "211-38-40517", "070-4812-3301", "contact@shortslab.example.com"),
  "데헷이": business("데헷이", "타로앤코드", "이서연", "305-12-88741", "070-7715-2046", "hello@tarotcode.example.com"),
  "심금": business("심금", "스레드웍스", "박준호", "614-20-35198", "070-5023-8814", "biz@threadworks.example.com"),
  "반포자이가즈아": business("반포자이가즈아", "방방스튜디오", "최민재", "418-27-30962", "070-8130-4472", "studio@bangbang.example.com"),
  "부자프로그램": business("부자프로그램", "월억컴퍼니", "정하윤", "129-81-55307", "070-4409-1185", "help@wolukco.example.com"),
  "악싱": business("악싱", "글로벌셀러랩", "강지훈", "220-45-19873", "070-6621-9037", "support@globalseller.example.com"),
  "쇼츠열공": business("쇼츠열공", "벤츠미디어", "윤서진", "314-66-02489", "070-3398-5560", "contact@benzmedia.example.com"),
  "4000": business("4000", "오토쇼츠", "한지민", "507-33-71640", "070-2256-7718", "auto@autoshorts.example.com"),
  "카이안": business("카이안", "사주랩", "오태경", "138-09-64215", "070-9914-3302", "info@sajulab.example.com"),
  "우리은하": business("우리은하", "클릭커넥트", "신유나", "612-24-37058", "070-4471-6629", "biz@clickconnect.example.com"),
  "윤쉼표": business("윤쉼표", "게르보뮤직", "임채원", "402-58-91736", "070-8852-0147", "music@gerbo.example.com"),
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
