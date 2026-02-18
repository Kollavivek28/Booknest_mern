import { X, Star, ShoppingCart } from "lucide-react";
import { Book } from "@/data/books";
import { useCart } from "@/context/CartContext";

interface BookDetailModalProps {
  book: Book | null;
  onClose: () => void;
}

export default function BookDetailModal({ book, onClose }: BookDetailModalProps) {
  const { addToCart } = useCart();

  if (!book) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
      <div
        className="relative max-h-[90vh] w-full max-w-2xl animate-scale-in overflow-y-auto rounded-xl border bg-background p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col gap-6 md:flex-row">
          <div className="relative aspect-[2/3] w-full max-w-[200px] flex-shrink-0 overflow-hidden rounded-lg mx-auto md:mx-0">
            <img
              src={book.cover}
              alt={`Cover of ${book.title}`}
              className="h-full w-full object-cover"
            />
            {book.badge && (
              <span
                className={`absolute left-2 top-2 rounded-md px-2 py-0.5 text-xs font-bold uppercase text-primary-foreground ${
                  book.badge === "new" ? "bg-badge-new" : "bg-badge-bestseller"
                }`}
              >
                {book.badge}
              </span>
            )}
          </div>

          <div className="flex-1">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {book.genre}
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-foreground">{book.title}</h2>
            <p className="mt-1 text-muted-foreground">by {book.author}</p>

            <div className="mt-3 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(book.rating) ? "fill-star text-star" : "text-muted"
                  }`}
                />
              ))}
              <span className="ml-2 text-sm text-muted-foreground">{book.rating} / 5</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-foreground/80">{book.description}</p>

            <div className="mt-6 flex items-center gap-4">
              <span className="font-display text-3xl font-bold text-foreground">
                ${book.price.toFixed(2)}
              </span>
              <span
                className={`text-sm font-medium ${book.inStock ? "text-badge-new" : "text-destructive"}`}
              >
                {book.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            <button
              disabled={!book.inStock}
              onClick={() => {
                addToCart(book);
                onClose();
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
