import { Star, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useWishlist } from "@/contexts/WishlistContext";
import { useAuth } from "@/contexts/AuthContext";
import { CATEGORY_TAG_STYLES, CATEGORY_TAG_FALLBACK } from "@/lib/constants";

export interface Book {
  id: string;
  /** 실제 서비스의 상품 주소. dihabooks.com/book/{slug} */
  slug?: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  /** 누적 판매량. 메인 베스트셀러 정렬 기준. */
  salesCount?: number;
  category: string;
  image: string;
  badge?: "BEST" | "NEW" | "TOP" | "BEST_TEACHER";
  pageCount?: number;
}

interface BookCardProps {
  book: Book;
}

const badgeStyles: Record<string, string> = {
  BEST: "bg-destructive text-destructive-foreground",
  NEW: "bg-foreground text-background",
  TOP: "bg-primary text-primary-foreground",
  BEST_TEACHER: "badge-gold",
};

/** 화면에 보이는 배지 문구. 따로 없으면 값 그대로 쓴다. */
const badgeLabels: Record<string, string> = {
  BEST_TEACHER: "Best Teacher",
};

const BookCard = ({ book }: BookCardProps) => {
  const { isWished, toggleWish } = useWishlist();
  const { isLoggedIn } = useAuth();
  const wished = isWished(book.id);

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLoggedIn) {
      toggleWish(book.id);
    }
  };

  return (
    <Link to={`/book/${book.id}`} className="group block">
      <div className="relative overflow-hidden rounded-lg tablet:rounded-xl bg-[#f4f4f6] aspect-[4/3]">
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
        {book.badge && (
          <span
            className={`absolute top-2 left-2 tablet:top-3 tablet:left-3 px-2 py-0.5 tablet:px-2.5 tablet:py-1 text-[11px] tablet:text-xs font-bold rounded-md ${badgeStyles[book.badge]}`}
          >
            {badgeLabels[book.badge] ?? book.badge}
          </span>
        )}
        {/* Wishlist heart */}
        {isLoggedIn && (
          <button
            onClick={handleWish}
            className="absolute top-2 right-2 tablet:top-3 tablet:right-3 p-1.5 rounded-full bg-background/70 backdrop-blur-sm hover:bg-background/90 transition-colors"
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                wished ? "fill-destructive text-destructive" : "text-foreground/60"
              }`}
            />
          </button>
        )}
      </div>
      <div className="mt-2 tablet:mt-3 space-y-0.5 tablet:space-y-1">
        {/* Category tag and rating share a row — min-w-0 lets the tag ellipsize
            instead of pushing the rating out of the card on narrow columns. */}
        <div className="flex items-center gap-1.5">
          <span
            className={`text-[11px] tablet:text-xs font-medium px-2 py-0.5 rounded shrink min-w-0 truncate ${
              CATEGORY_TAG_STYLES[book.category] ?? CATEGORY_TAG_FALLBACK
            }`}
          >
            {book.category}
          </span>
          <span className="flex items-center gap-1 shrink-0">
            <Star className="h-3 w-3 tablet:h-3.5 tablet:w-3.5 fill-star text-star" />
            <span className="text-[11px] tablet:text-xs font-medium">{book.rating}</span>
            <span className="text-[11px] tablet:text-xs text-muted-foreground">({book.reviewCount})</span>
          </span>
        </div>
        <h3 className="text-xs tablet:text-sm font-semibold leading-snug line-clamp-2">
          {book.title}
        </h3>
        <p className="text-[11px] tablet:text-xs text-muted-foreground">{book.author}</p>
        {/* Sale price only — the discount rate and struck-through list price stay
            on the product detail page. */}
        <div className="flex items-center gap-1.5 tablet:gap-2 flex-wrap">
          <span className="text-xs tablet:text-sm font-bold">{book.price.toLocaleString()}원</span>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
