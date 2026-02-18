import { Star, ShoppingCart } from "lucide-react";
import { Book } from "@/data/books";
import { useCart } from "@/context/CartContext";

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
}

export default function BookCard({ book, onSelect }: BookCardProps) {
  const { addToCart } = useCart();

  return (
    <div
      className="group animate-fade-in cursor-pointer overflow-hidden rounded-lg border bg-card transition-shadow hover:shadow-lg"
      style={{ animationDelay: `${Math.random() * 0.3}s` }}
    >
      <div className="relative aspect-[2/3] overflow-hidden" onClick={() => onSelect(book)}>
        <img
          src={book.cover}
          alt={`Cover of ${book.title} by ${book.author}`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {book.badge && (
          <span
            className={`absolute left-2 top-2 rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-primary-foreground ${
              book.badge === "new" ? "bg-badge-new" : "bg-badge-bestseller"
            }`}
          >
            {book.badge}
          </span>
        )}
        {!book.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/50">
            <span className="rounded-md bg-background px-3 py-1 text-sm font-semibold text-foreground">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3
          className="font-display text-base font-semibold leading-tight text-foreground line-clamp-1 cursor-pointer hover:text-primary"
          onClick={() => onSelect(book)}
        >
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>

        <div className="mt-2 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${
                i < Math.floor(book.rating) ? "fill-star text-star" : "text-muted"
              }`}
            />
          ))}
          <span className="ml-1 text-xs text-muted-foreground">{book.rating}</span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="font-display text-lg font-bold text-foreground">
            ${book.price.toFixed(2)}
          </span>
          <button
            disabled={!book.inStock}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(book);
            }}
            className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
